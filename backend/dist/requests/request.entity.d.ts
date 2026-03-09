import { Car } from "src/cars/cars.entity";
import { User } from "src/users/users.entity";
export declare enum RequestStatus {
    NEW = "new",
    IN_PROGRESS = "in_progress",
    CONTACTED = "contacted",
    REJECTED = "rejected",
    CONVERTED = "converted"
}
export declare class Request {
    id: number;
    carId: number;
    name: string;
    phone: string;
    comment?: string;
    createdAt: Date;
    updatedAt: Date;
    status: RequestStatus;
    managerId?: number;
    manager?: User;
    statusComment?: string;
    car: Car;
}
