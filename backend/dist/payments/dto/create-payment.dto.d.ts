import { PaymentType } from "../payment.entity";
export declare class CreatePaymentDto {
    dealId: number;
    amount: number;
    date: Date;
    paymentType: PaymentType;
}
