import { prisma } from "@shared/config/prisma";
import { UserRepository } from "@users/user.repository";
import { User } from "@generated/prisma";

export class PrismaUserRepository implements UserRepository {
    create(data: Omit<User, "id" | "createdAt">): Promise<User> {
        return prisma.user.create({ data });
    }
    findByEmail(email: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { email }
        })
    }

}