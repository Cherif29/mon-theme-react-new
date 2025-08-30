const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
    info: (message, ...args) => {
        if (isDevelopment) {
            console.info(`[Info] ${message}`, ...args);
        }
    },
    
    error: (message, error) => {
        if (isDevelopment) {
            console.error(`[Error] ${message}`, error);
        }
    },
    
    warn: (message, ...args) => {
        if (isDevelopment) {
            console.warn(`[Warning] ${message}`, ...args);
        }
    }
};