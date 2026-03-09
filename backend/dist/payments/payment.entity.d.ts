import { Deal } from "../deals/deal.entity";
export declare enum PaymentType {
    DEPOSIT = "deposit",
    FINAL = "final",
    REFUND = "refund"
}
export declare class Payment {
    id: number;
    dealId: number;
    deal: Deal;
    amount: number;
    date: Date;
    paymentType: PaymentType;
    createdAt: Date;
}
