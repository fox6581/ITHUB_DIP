import { User } from "../users/users.entity";
export declare class AuditLog {
    id: number;
    userId: number | null;
    user: User | null;
    action: string;
    entityType: string;
    entityId: number;
    timestamp: Date;
}
