declare namespace Express {
    interface Request {
        user?: {
            id: string;
            email: string;
            // Add any other user properties you want to include
        };
    }
}