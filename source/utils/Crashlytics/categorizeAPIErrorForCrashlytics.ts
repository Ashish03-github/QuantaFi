const categorizeAPIErrorForCrashlytics = (error: any): string => {
    if (!error.response) return "Network Error";

    const status = Number(error.response?.status) || 0;

    switch (status) {
        case 400: return "Bad Request (400)";
        case 401: return "Unauthorized (401)";
        case 403: return "Forbidden (403)";
        case 404: return "Not Found (404)";
        case 422: return "Validation Error (422)";
        case 500: return "Internal Server Error (500)";
        case 502: return "Bad Gateway (502)";
        case 503: return "Service Unavailable (503)";
        case 504: return "Gateway Timeout (504)";
    }

    if (status >= 500) return `Server Error (${status})`;
    if (status >= 400) return `Client Error (${status})`;

    return "Unknown Error";
};
