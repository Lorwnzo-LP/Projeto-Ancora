import { Request, Response, NextFunction } from "express";

function errorMiddleware(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  return res.status(500).json({
    message: err.message || "Erro interno do servidor",
  });
}

export default errorMiddleware;