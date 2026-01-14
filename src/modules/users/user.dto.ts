export interface CreateUserDTO {
    name: string;
    email: string;
    password: string;
    role: "ADMIN" | "PROFESSIONAL" | "CLIENT";
}

export interface UserResponseDTO {
    id: string;
    name: string;
    email: string;
    role: string;
}