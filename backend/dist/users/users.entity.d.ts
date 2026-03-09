import { Car } from "../cars/cars.entity";
import { Role } from "../roles/role.entity";
import { Deal } from "src/deals/deal.entity";
import { TestDrive } from "src/test-drives/test-drive.entity";
import { AuditLog } from "src/audit-logs/audit-log.entity";
export declare class User {
    id: number;
    email: string;
    name: string;
    password: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
    roles: Role[];
    cars: Car[];
    clientDeals: Deal[];
    managerDeals: Deal[];
    testDrivesAsClient: TestDrive[];
    testDrivesAsManager: TestDrive[];
    auditLogs: AuditLog[];
}
