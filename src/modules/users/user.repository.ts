import { User } from "@prisma/client";
export interface UserRepository {
    create(data: Omit<User, "id" | "createdAt">): Promise<User>;

    findByEmail(email: string): Promise<User | null>;
}