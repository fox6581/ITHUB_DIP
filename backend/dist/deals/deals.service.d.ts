import { Repository } from "typeorm";
import { Deal, DealStatus } from "./deal.entity";
import { CreateDealDto } from "./dto/create-deal.dto";
import { UpdateDealDto } from "./dto/update-deal.dto";
import { AuditLogsService } from "src/audit-logs/audit-logs.service";
export declare class DealsService {
    private readonly dealRepository;
    private readonly auditLogsService;
    constructor(dealRepository: Repository<Deal>, auditLogsService: AuditLogsService);
    create(createDto: CreateDealDto, userId: number): Promise<Deal>;
    update(id: number, updateDto: UpdateDealDto, userId: number): Promise<Deal>;
    remove(id: number, userId: number): Promise<void>;
    findAll(): Promise<Deal[]>;
    findOne(id: number): Promise<Deal>;
    findByStatus(status: DealStatus): Promise<Deal[]>;
    findByCarId(carId: number): Promise<Deal[]>;
}
