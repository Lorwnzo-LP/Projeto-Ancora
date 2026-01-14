import bcrypt from "bcrypt";
import { UserRepository } from "./user.repository";
import { CreateUserDTO } from "./user.dto";
import { User } from "@prisma/client";
import { generateToken } from "@shared/utils/jwt";

export class UserService {
    constructor(private userRepository: UserRepository) { }

    async createUser(data: CreateUserDTO): Promise<User> {
        const userAlreadyExists = await this.userRepository.findByEmail(data.email);


        if (userAlreadyExists) {
            throw new Error("User already exists");
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = await this.userRepository.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role
        })
        return user;
    }

    async login(email: string, password: string) {
        const user = await this.userRepository.findByEmail(email);

        if (!user) {
            throw new Error("Invalid credentials");
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            throw new Error("Invalid credentials");
        }

        const token = generateToken({
            id: user.id,
            role: user.role
        });

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }

}