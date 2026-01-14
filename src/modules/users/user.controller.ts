import { Request, Response } from "express";
import { UserService } from "./user.service";

export class UserController {
    constructor(private readonly userService: UserService) { }

    async create(req: Request, res: Response): Promise<Response> {
        const user = await this.userService.createUser(req.body);

        return res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        });
    }

    async login(req: Request, res: Response): Promise<Response> {
        const { email, password } = req.body;
        const result = await this.userService.login(email, password);

        return res.status(200).json(result);
    }
}