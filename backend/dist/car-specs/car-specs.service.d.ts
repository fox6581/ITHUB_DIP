import { Repository } from "typeorm";
import { CarSpec } from "./car-spec.entity";
import { CreateCarSpecDto } from "./dto/create-car-spec.dto";
import { UpdateCarSpecDto } from "./dto/update-car-spec.dto";
export declare class CarSpecsService {
    private readonly carSpecRepository;
    constructor(carSpecRepository: Repository<CarSpec>);
    create(createDto: CreateCarSpecDto): Promise<CarSpec>;
    findAll(): Promise<CarSpec[]>;
    findOne(id: number): Promise<CarSpec>;
    update(id: number, updateDto: UpdateCarSpecDto): Promise<CarSpec>;
    remove(id: number): Promise<void>;
    findByCarId(carId: number): Promise<CarSpec[]>;
}
