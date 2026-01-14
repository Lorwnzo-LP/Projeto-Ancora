import authMiddleware from "../auth.middleware";
import { verifyToken } from "@shared/utils/jwt";

import { Request, Response, NextFunction } from "express";

jest.mock("@/shared/utils/jwt")

describe("authMiddleware", () => {
    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: Partial<NextFunction>;

    beforeEach(() => {
        req = {
            headers: {}
        };

        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        next = jest.fn();
    });

    it("should return 401 if token is not provided", () => {
        authMiddleware(req as Request, res as Response, next as NextFunction)

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            message: "Token not provided"
        });

    });

    it("should return 401 if token is invalid", () => {
        req.headers = {
            authorization: "Bearer invalid-token"
        };

        (verifyToken as jest.Mock).mockImplementation(() => {
            throw new Error("Invalid token");
        });

        authMiddleware(req as Request, res as Response, next as NextFunction);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            message: "Invalid or expired token"
        });

        expect(next).not.toHaveBeenCalled();
    });

    it("should call next if token is valid", () => {
        req.headers = {
            authorization: "Bearer valid-token"
        };

        (verifyToken as jest.Mock).mockReturnValue({
            id: "user-id",
            role: "ADMIN"
        });

        authMiddleware(req as Request, res as Response, next as NextFunction);

        expect(req.user).toEqual({
            id:"user-id",
            role: "ADMIN"
        })

        expect(next).toHaveBeenCalled();
    })

})