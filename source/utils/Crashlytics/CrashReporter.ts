import crashlytics, { getCrashlytics, setCrashlyticsCollectionEnabled } from "@react-native-firebase/crashlytics";

interface CrashContext {
    screen?: string;
    userId?: string;
    email?: string;
    reason?: string;
}

interface ApiDetails extends CrashContext {
    method?: string;
    status?: number;
    url?: string;
    data?: any;
}

class CrashReporter {
    /** ✅ Track logged-in user */
    static setUser(userId: string, email: string) {
        crashlytics().setUserId(userId);
        crashlytics().setAttribute("email", String(email));
        crashlytics().log(`[USER] Logged in user set: ${userId}, ${email}`);
    }

    /** ✅ Clear user when logging out */
    static clearUser() {
        crashlytics().setUserId("");
        const attributesToClear = [
            "email",
            "screen",
            "reason",
            "api_url",
            "method",
            "status",
        ];
        attributesToClear.forEach(attr => {
            crashlytics().setAttribute(attr, "");
        });
        crashlytics().log("[USER] Cleared user context (logged out)");
    }

    /** ✅ Track current screen */
    static setScreen(screen: string) {
        crashlytics().setAttribute("current_screen", screen);
        crashlytics().log(`[SCREEN] Navigated to: ${screen}`);
    }

    /** 🔹 Internal: set attributes from context */
    private static setContextAttributes(context: CrashContext) {
        if (context.userId) crashlytics().setAttribute("userId", String(context.userId));
        if (context.email) crashlytics().setAttribute("email", String(context.email));
        if (context.screen) crashlytics().setAttribute("screen", String(context.screen));
        if (context.reason) crashlytics().setAttribute("reason", String(context.reason));
    }

    /** 🔹 Internal: set multiple attributes */
    private static setAttributes(attributes: Record<string, any>) {
        Object.entries(attributes).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                crashlytics().setAttribute(key, String(value));
            }
        });
    }

    /** ✅ Record any crash with context */
    static recordCrash(error: Error, context: CrashContext = {}) {
        this.setContextAttributes(context);
        crashlytics().log(`[CRASH] ${context.reason || error.message}`);
        crashlytics().recordError(error);
    }

    /** ✅ Record API failures */
    static reportApiFailure(apiName: string, error: any, context?: ApiDetails) {
        try {
            const attributes: Record<string, any> = {
                api: apiName || "",
                method: context?.method || "",
                url: context?.url || "",
                status: context?.status ?? "",
                screen: context?.screen || "",
                reason: context?.reason || `API Failure: ${apiName}`,
                userId: context?.userId || "User not available",
                email: context?.email || "Email not available",
            };

            if (context?.data) {
                try {
                    attributes["data"] = JSON.stringify(context.data);
                } catch {
                    attributes["data"] = "unserializable";
                }
            }

            this.setAttributes(attributes);

            crashlytics().log(
                `[API FAILURE] ${apiName} | 
                UserId: ${attributes.userId} | 
                Email: ${attributes.email} | ` +
                `${attributes.method} ${attributes.url} | 
                Status: ${attributes.status} | 
                Reason: ${attributes.reason}`
            );

            const finalError =
                error instanceof Error ? error : new Error(JSON.stringify(error));

            this.recordCrash(finalError, context);

        } catch (err) {
            console.error("CrashReporter.reportApiFailure failed:", err);
        }
    }

    /** ✅ Record screen-level errors */
    static reportScreenError(screen: string, error: any, context?: CrashContext) {
        try {
            const attributes: Record<string, any> = {
                screen,
                reason: context?.reason || `Screen Error: ${screen}`,
                email: context?.email,
                userId: context?.userId,
            };

            this.setAttributes(attributes);

            crashlytics().log(
                `[SCREEN ERROR] UserId: ${attributes.userId} | Email: ${attributes.email} | ` +
                `Screen: ${screen} | Reason: ${attributes.reason}`
            );

            const finalError =
                error instanceof Error ? error : new Error(JSON.stringify(error));

            this.recordCrash(finalError, { ...context, screen });
        } catch (err) {
            console.error("CrashReporter.reportScreenError failed:", err);
        }
    }

    /** ✅ Setup global handlers for uncaught errors */
    static setupGlobalHandler() {
        // crashlytics().setCrashlyticsCollectionEnabled(true);
        ErrorUtils.setGlobalHandler((error: any, isFatal?: boolean) => {
            this.recordCrash(
                error instanceof Error ? error : new Error(String(error)),
                { reason: isFatal ? "Fatal JS Error" : "Unhandled JS Error" }
            );
        });

        // Handle unhandled promise rejections
        process.on?.("unhandledRejection", (error: any) => {
            this.recordCrash(
                error instanceof Error ? error : new Error(String(error)),
                { reason: "Unhandled Promise Rejection" }
            );
        });
    }

    static logEvent(message: string, context: Record<string, any> = {}) {
        let formatted = `[EVENT] ${message}`;
        if (Object.keys(context).length > 0) {
            formatted += " | " + JSON.stringify(context);
        }
        crashlytics().log(formatted);
    }
}

export default CrashReporter;
