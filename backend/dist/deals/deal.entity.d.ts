import { Car } from "../cars/cars.entity";
import { User } from "../users/users.entity";
import { Payment } from "src/payments/payment.entity";
export declare enum PaymentMethod {
    CASH = "cash",
    CREDIT = "credit",
    LEASING = "leasing"
}
export declare enum DealStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    COMPLETED = "completed"
}
export declare class Deal {
    id: number;
    carId: number;
    car: Car;
    clientId: number;
    client: User;
    managerId: number;
    manager: User;
    priceFinal: number;
    paymentMethod: PaymentMethod;
    status: DealStatus;
    createdAt: Date;
    updatedAt: Date;
    payments: Payment[];
}
