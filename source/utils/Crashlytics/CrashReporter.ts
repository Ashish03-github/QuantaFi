import crashlytics from "@react-native-firebase/crashlytics";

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
    static setUser(userId: string, email: string) {
        crashlytics().setUserId(userId);
        crashlytics().setAttribute("email", String(email));
        crashlytics().log(`[USER] Logged in user set: ${userId}, ${email}`);
    }

    private static setContextAttributes(context: CrashContext) {
        if (context.userId) crashlytics().setAttribute("userId", String(context.userId));
        if (context.email) crashlytics().setAttribute("email", String(context.email));
        if (context.screen) crashlytics().setAttribute("screen", String(context.screen));
        if (context.reason) crashlytics().setAttribute("reason", String(context.reason));
    }

    private static setAttributes(attributes: Record<string, any>) {
        Object.entries(attributes).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                crashlytics().setAttribute(key, String(value));
            }
        });
    }

    static recordCrash(error: Error, context: CrashContext = {}) {
        this.setContextAttributes(context);
        crashlytics().log(`[CRASH] ${context.reason || error.message}`);
        crashlytics().recordError(error);
    }

    static reportApiFailure(apiName: string, error: any, context?: ApiDetails) {
        try {
            const attributes: Record<string, any> = {
                api: apiName || "",
                method: context?.method || "",
                url: context?.url || "",
                status: context?.status ?? "",
                screen: context?.screen || "",
                reason: context?.reason || `API Failure: ${apiName}`,
            };

            if (context?.data) {
                try {
                    attributes["data"] = JSON.stringify(context.data);
                } catch {
                    attributes["data"] = "unserializable";
                }
            }

            this.setAttributes(attributes);

            // Add breadcrumb log
            crashlytics().log(
                `[API FAILURE] ${apiName} | ${attributes.method} ${attributes.url} | Status: ${attributes.status} | Reason: ${attributes.reason}`
            );

            const finalError =
                error instanceof Error ? error : new Error(JSON.stringify(error));

            this.recordCrash(finalError, context);
        } catch (err) {
            console.error("CrashReporter.reportApiFailure failed:", err);
        }
    }

    static reportScreenError(screen: string, error: any, context?: CrashContext) {
        try {
            const attributes: Record<string, any> = {
                screen,
                reason: context?.reason || `Screen Error: ${screen}`,
            };

            this.setAttributes(attributes);

            // Add breadcrumb log
            crashlytics().log(
                `[SCREEN ERROR] Screen: ${screen} | Reason: ${attributes.reason}`
            );

            const finalError =
                error instanceof Error ? error : new Error(JSON.stringify(error));

            this.recordCrash(finalError, { ...context, screen });
        } catch (err) {
            console.error("CrashReporter.reportScreenError failed:", err);
        }
    }
}

export default CrashReporter;
