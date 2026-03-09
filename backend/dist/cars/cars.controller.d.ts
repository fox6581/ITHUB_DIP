import { CarsService, type CarFilter } from "./cars.service";
import { Car, CarStatus } from "./cars.entity";
import { CreateCarDto } from "../dto/create-car.dto";
import { UpdateCarDto } from "../dto/update-car.dto";
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    create(createCarDto: CreateCarDto, userId: number): Promise<Car>;
    findAll(filters: CarFilter): Promise<Car[]>;
    findByStatus(status: CarStatus): Promise<Car[]>;
    findOne(id: number): Promise<Car>;
    update(id: number, updateCarDto: UpdateCarDto, userId: number): Promise<Car>;
    remove(id: number, userId: number): Promise<void>;
}
