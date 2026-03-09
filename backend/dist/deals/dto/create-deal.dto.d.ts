import { PaymentMethod, DealStatus } from "../deal.entity";
export declare class CreateDealDto {
    carId: number;
    clientId: number;
    managerId: number;
    priceFinal: number;
    paymentMethod?: PaymentMethod;
    status?: DealStatus;
}
