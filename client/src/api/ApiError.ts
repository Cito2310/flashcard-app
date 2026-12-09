type ErrorBody = {
    message?: string;
    errors?: { path: string; message: string }[];
};

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

export const parseErrorMessage = (data: unknown) => {
    const body = (data ?? {}) as ErrorBody;
    if (body.message) return body.message;
    if (body.errors?.length) return body.errors.map((error) => error.message).join(", ");
    return "Unexpected error";
};

export const toErrorMessage = (error: unknown) => (error instanceof Error ? error.message : "Unexpected error");
