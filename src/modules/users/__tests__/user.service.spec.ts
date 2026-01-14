import { UserService } from "../user.service";
import { UserRepository } from "../user.repository";
import bcrypt from "bcrypt";

jest.mock("bcrypt");

describe("UserService", () => {
    let userService: UserService;
    let userRepository: jest.Mocked<UserRepository>;

    beforeEach(() => {
        userRepository = {
            create: jest.fn(),
            findByEmail: jest.fn()
        } as any;

        userService = new UserService(userRepository);
    });

    it("should create a user with hashed password", async () => {
        (bcrypt.hash as jest.Mock).mockResolvedValue("hashed-password");
        userRepository.findByEmail.mockResolvedValue(null);
        userRepository.create.mockResolvedValue({
            id: "1",
            name: "Lorenzo",
            email: "test@email.com",
            password: "hashed-password",
            role: "ADMIN",
            createdAt: new Date()
        });

        const user = await userService.createUser({
            name: "Lorenzo",
            email: "test@email.com",
            password: "123456",
            role: "ADMIN"
        });
        expect(bcrypt.hash).toHaveBeenCalled();
        expect(user.password).toBe("hashed-password");
    });

    it("should not allow duplicate email", async () => {
        userRepository.findByEmail.mockResolvedValue({} as any);

        await expect(
            userService.createUser({
                name: "Lorenzo",
                email: "test@email.com",
                password: "123",
                role: "ADMIN"
            })
        ).rejects.toThrow("User already exists");
    })


    it("should login and return token", async () => {
        (bcrypt.compare as jest.Mock).mockResolvedValue(true);

        userRepository.findByEmail.mockResolvedValue({
            id: "1",
            name: "Lorenzo",
            email: "test@email.com",
            password: "hashed",
            role: "ADMIN",
            createdAt: new Date()
        });

        const result = await userService.login("test@email.com", "123");

        expect(result.token).toBeDefined();
        expect(result.user.email).toBe("test@email.com");
    });
})