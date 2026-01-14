export type UserRole = "ADMIN" | "PROFESSIONAL" | "CLIENT";

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    createdAt: Date;
}