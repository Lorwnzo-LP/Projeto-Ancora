import { Router } from "express";
import { UserController } from "./user.controller";
import { PrismaUserRepository } from "./prisma/repository";
import { UserService } from "./user.service";

const userRoutes = Router();

const userRepository = new PrismaUserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRoutes.post("/create", async (req, res) => userController.create(req, res));
userRoutes.post("/login", async (req, res) => userController.login(req, res));


export default userRoutes;