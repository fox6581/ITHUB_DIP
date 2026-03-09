import { AuthService } from "./auth.service";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";
import express from "express";
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
            phone: string;
            roles: string[];
        };
    }>;
    login(loginDto: LoginDto, res: express.Response): Promise<{
        user: {
            id: number;
            email: string;
            name: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            roles: import("../roles/role.entity").Role[];
            cars: import("../cars/cars.entity").Car[];
            clientDeals: import("../deals/deal.entity").Deal[];
            managerDeals: import("../deals/deal.entity").Deal[];
            testDrivesAsClient: import("../test-drives/test-drive.entity").TestDrive[];
            testDrivesAsManager: import("../test-drives/test-drive.entity").TestDrive[];
            auditLogs: import("../audit-logs/audit-log.entity").AuditLog[];
        };
    }>;
    getProfile(req: any): unknown;
    getAllUsers(): Promise<{
        id: number;
        name: string;
        email: string;
        phone: string;
        roles: string[];
    }[]>;
    updateUser(id: number, updateData: Partial<RegisterDto>): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
            phone: string;
            roles: string[];
        };
    }>;
    deleteUser(id: number): Promise<{
        message: string;
    }>;
}
