import { Repository } from "typeorm";
import { AuditLog } from "./audit-log.entity";
import { CreateAuditLogDto } from "./dto/create-audit-log.dto";
export declare class AuditLogsService {
    private readonly auditLogRepository;
    constructor(auditLogRepository: Repository<AuditLog>);
    create(createDto: CreateAuditLogDto): Promise<AuditLog>;
    findAll(): Promise<AuditLog[]>;
    findByUser(userId: number): Promise<AuditLog[]>;
    findByEntity(entityType: string, entityId: number): Promise<AuditLog[]>;
    findLastActions(limit?: number): Promise<AuditLog[]>;
}
