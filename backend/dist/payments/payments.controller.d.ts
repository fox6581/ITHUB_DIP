import { PaymentsService } from "./payments.service";
import { CreatePaymentDto } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { Payment, PaymentType } from "./payment.entity";
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    create(createDto: CreatePaymentDto, userId: number): Promise<Payment>;
    findAll(): Promise<Payment[]>;
    findOne(id: number): Promise<Payment>;
    update(id: number, updateDto: UpdatePaymentDto, userId: number): Promise<Payment>;
    remove(id: number, userId: number): Promise<void>;
    findByDealId(dealId: number): Promise<Payment[]>;
    findByType(paymentType: PaymentType): Promise<Payment[]>;
}
