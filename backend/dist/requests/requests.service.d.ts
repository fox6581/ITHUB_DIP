import { Repository } from "typeorm";
import { CreateRequestDto } from "./dto/create-request.dto";
import { UpdateRequestStatusDto } from "./dto/update-request-status.dto";
import { Request } from "./request.entity";
import { AuditLogsService } from "../audit-logs/audit-logs.service";
export declare class RequestsService {
    private readonly requestRepository;
    private readonly auditLogsService;
    private readonly REQUEST_STATUS_LABELS;
    constructor(requestRepository: Repository<Request>, auditLogsService: AuditLogsService);
    create(createDto: CreateRequestDto): Promise<Request>;
    updateStatus(id: number, updateDto: UpdateRequestStatusDto, managerId: number): Promise<Request>;
    findAll(): Promise<Request[]>;
}
