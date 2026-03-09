import { Car } from "../cars/cars.entity";
import { User } from "../users/users.entity";
export declare enum TestDriveResult {
    SCHEDULED = "scheduled",
    COMPLETED = "completed",
    CANCELED = "canceled"
}
export declare class TestDrive {
    id: number;
    carId: number;
    car: Car;
    userId: number;
    user: User;
    managerId: number;
    manager: User;
    date: Date;
    result: TestDriveResult;
    comment?: string;
    createdAt: Date;
    updatedAt: Date;
}
