import { CarStatus } from "../cars/cars.entity";
export declare class CreateCarDto {
    brand: string;
    model: string;
    year: number;
    price: number;
    mileage?: number;
    color?: string;
    status?: CarStatus;
    description?: string;
}
