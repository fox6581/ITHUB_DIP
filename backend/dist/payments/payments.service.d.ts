import { Repository } from "typeorm";
import { Payment, PaymentType } from "./payment.entity";
import { CreatePaymentDto } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { AuditLogsService } from "src/audit-logs/audit-logs.service";
export declare class PaymentsService {
    private readonly paymentRepository;
    private readonly auditLogsService;
    constructor(paymentRepository: Repository<Payment>, auditLogsService: AuditLogsService);
    create(createDto: CreatePaymentDto, userId: number): Promise<Payment>;
    findAll(): Promise<Payment[]>;
    findOne(id: number): Promise<Payment>;
    update(id: number, updateDto: UpdatePaymentDto, userId: number): Promise<Payment>;
    remove(id: number, userId: number): Promise<void>;
    findByDealId(dealId: number): Promise<Payment[]>;
    findByType(paymentType: PaymentType): Promise<Payment[]>;
}
