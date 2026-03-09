import { JwtService } from "@nestjs/jwt";
import { Repository } from "typeorm";
import { User } from "../users/users.entity";
import { Role } from "../roles/role.entity";
import { RolesService } from "../roles/roles.service";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";
export declare class AuthService {
    private jwtService;
    private usersRepo;
    private rolesService;
    constructor(jwtService: JwtService, usersRepo: Repository<User>, rolesService: RolesService);
    register(registerDto: RegisterDto): Promise<{
        id: number;
        email: string;
        name: string;
        phone: string;
        createdAt: Date;
        updatedAt: Date;
        roles: Role[];
        cars: import("../cars/cars.entity").Car[];
        clientDeals: import("../deals/deal.entity").Deal[];
        managerDeals: import("../deals/deal.entity").Deal[];
        testDrivesAsClient: import("../test-drives/test-drive.entity").TestDrive[];
        testDrivesAsManager: import("../test-drives/test-drive.entity").TestDrive[];
        auditLogs: import("../audit-logs/audit-log.entity").AuditLog[];
    }>;
    login(loginDto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: number;
            email: string;
            name: string;
            phone: string;
            createdAt: Date;
            updatedAt: Date;
            roles: Role[];
            cars: import("../cars/cars.entity").Car[];
            clientDeals: import("../deals/deal.entity").Deal[];
            managerDeals: import("../deals/deal.entity").Deal[];
            testDrivesAsClient: import("../test-drives/test-drive.entity").TestDrive[];
            testDrivesAsManager: import("../test-drives/test-drive.entity").TestDrive[];
            auditLogs: import("../audit-logs/audit-log.entity").AuditLog[];
        };
    }>;
    updateUser(id: number, updateData: Partial<RegisterDto>): Promise<User>;
    findAllUsers(): Promise<User[]>;
    deleteUser(id: number): Promise<void>;
}
