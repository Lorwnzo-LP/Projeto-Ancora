
import { prisma } from "@/shared/config/prisma";
import { UserRepository } from "@users/user.repository";
import { User } from "@prisma/client";

export class PrismaUserRepository implements UserRepository {
    async create(data: Omit<User, "id" | "createdAt">): Promise<User> {
        return prisma.user.create({ data });
    }

    async findByEmail(email: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { email }
        });
    }
}