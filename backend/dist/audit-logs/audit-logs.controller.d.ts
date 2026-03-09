import { AuditLogsService } from "./audit-logs.service";
import { CreateAuditLogDto } from "./dto/create-audit-log.dto";
import { AuditLog } from "./audit-log.entity";
export declare class AuditLogsController {
    private readonly auditLogsService;
    constructor(auditLogsService: AuditLogsService);
    create(createDto: CreateAuditLogDto): Promise<AuditLog>;
    findAll(): Promise<AuditLog[]>;
    findByUser(userId: number): Promise<AuditLog[]>;
    findByEntity(entityType: string, entityId: number): Promise<AuditLog[]>;
    findLastActions(limit: number): Promise<AuditLog[]>;
}
