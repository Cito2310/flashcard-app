import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

// Error "controlado": se lanza desde controladores o middlewares con un status HTTP y un mensaje.
// Ej: throw new HttpError(401, "Invalid token") → el errorHandler responde 401 { message: "Invalid token" }.
export class HttpError extends Error {
    constructor(
        public readonly status: number,
        message: string
    ) {
        super(message);
        this.name = "HttpError";
    }
}

// Regla para traducir un error que NO es HttpError (de Express o Mongoose) a una respuesta HTTP.
// matches: decide si la regla aplica al error; status y message: lo que se le responde al cliente.
interface ErrorMapper {
    matches: (err: unknown) => boolean;
    status: number;
    message: string;
}

// El body de la petición no es JSON válido (lo lanza express.json() al parsear).
const isJsonParseError = (err: unknown): boolean =>
    typeof err === "object" && err !== null && "type" in err && err.type === "entity.parse.failed";

// Mongo rechazó el documento por violar un índice unique (código 11000). Ej: username repetido.
const isDuplicateKeyError = (err: unknown): boolean =>
    err instanceof mongoose.mongo.MongoServerError && err.code === 11000;

// Lista de reglas; se usa la primera que coincida.
const errorMappers: ErrorMapper[] = [
    { matches: isJsonParseError, status: 400, message: "Malformed JSON body" },
    // El documento no cumple el Schema de Mongoose (campo required faltante, enum inválido, etc.).
    { matches: (err) => err instanceof mongoose.Error.ValidationError, status: 400, message: "Invalid data" },
    // Un valor no se pudo convertir al tipo esperado. Ej: un id que no es un ObjectId válido.
    { matches: (err) => err instanceof mongoose.Error.CastError, status: 400, message: "Invalid value" },
    { matches: isDuplicateKeyError, status: 409, message: "Resource already exists" }
];

// Se registra después de todas las rutas: si ninguna respondió, la ruta no existe → 404.
export const notFound = (): never => {
    throw new HttpError(404, "Route not found");
};

// Middleware de errores de Express (lo reconoce por tener 4 parámetros). Va al final de index.ts.
// En Express 5 cualquier throw, incluso dentro de funciones async, termina aquí.
export const errorHandler = (err: unknown, _req: Request, res: Response, next: NextFunction): void => {
    // Si ya se empezó a enviar la respuesta no se puede cambiar; se delega al manejador por defecto de Express.
    if (res.headersSent) {
        next(err);
        return;
    }

    // Error lanzado a propósito por nuestro código: se responde con su status y mensaje.
    if (err instanceof HttpError) {
        res.status(err.status).json({ message: err.message });
        return;
    }

    // Error conocido de Express o Mongoose: se traduce con la regla que coincida.
    const mapper = errorMappers.find(({ matches }) => matches(err));

    if (mapper) {
        res.status(mapper.status).json({ message: mapper.message });
        return;
    }

    // Error inesperado (bug): se loguea completo en el servidor y al cliente solo se le da un mensaje genérico,
    // para no filtrar detalles internos.
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
};
