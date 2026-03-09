import { User } from "../users/users.entity";
import { CarImage } from "src/car-images/car-image.entity";
import { CarSpec } from "src/car-specs/car-spec.entity";
import { Deal } from "src/deals/deal.entity";
import { TestDrive } from "src/test-drives/test-drive.entity";
export declare enum CarStatus {
    AVAILABLE = "available",
    SOLD = "sold",
    RESERVED = "reserved"
}
export declare class Car {
    id: number;
    brand: string;
    model: string;
    year: number;
    price: number;
    mileage: number;
    color: string;
    status: CarStatus;
    description: string;
    createdBy: User;
    createdAt: Date;
    images: CarImage[];
    specs: CarSpec[];
    deals: Deal[];
    testDrives: TestDrive[];
}
