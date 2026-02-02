class lexerError extends Error {
    constructor(message: string) {
        super(`${message}`);
        this.name = "lexerError";
    }
}

export { lexerError };