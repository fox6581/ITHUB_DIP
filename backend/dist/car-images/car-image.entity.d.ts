import { Car } from "../cars/cars.entity";
export declare class CarImage {
    id: number;
    carId: number;
    car: Car;
    imageUrl: string;
    isMain: boolean;
}
