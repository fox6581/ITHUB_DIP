import { Repository } from "typeorm";
import { Car, CarStatus } from "./cars.entity";
import { User } from "../users/users.entity";
import { CreateCarDto } from "../dto/create-car.dto";
import { UpdateCarDto } from "../dto/update-car.dto";
import { AuditLogsService } from "src/audit-logs/audit-logs.service";
export interface CarFilter {
    brand?: string;
    model?: string;
    year?: number;
    minPrice?: number;
    maxPrice?: number;
    status?: CarStatus;
    color?: string;
}
export declare class CarsService {
    private readonly carRepository;
    private readonly userRepository;
    private readonly auditLogsService;
    constructor(carRepository: Repository<Car>, userRepository: Repository<User>, auditLogsService: AuditLogsService);
    create(createCarDto: CreateCarDto, userId: number): Promise<Car>;
    findAll(filters?: CarFilter): Promise<Car[]>;
    findOne(id: number): Promise<Car>;
    update(id: number, updateCarDto: UpdateCarDto, userId: number): Promise<Car>;
    remove(id: number, userId: number): Promise<void>;
    updateStatus(id: number, status: CarStatus): Promise<Car>;
    findByStatus(status: CarStatus): Promise<Car[]>;
}
