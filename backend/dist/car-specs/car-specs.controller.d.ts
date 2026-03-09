import { CarSpecsService } from "./car-specs.service";
import { CreateCarSpecDto } from "./dto/create-car-spec.dto";
import { UpdateCarSpecDto } from "./dto/update-car-spec.dto";
import { CarSpec } from "./car-spec.entity";
export declare class CarSpecsController {
    private readonly carSpecsService;
    constructor(carSpecsService: CarSpecsService);
    create(createDto: CreateCarSpecDto): Promise<CarSpec>;
    findAll(): Promise<CarSpec[]>;
    findOne(id: number): Promise<CarSpec>;
    update(id: number, updateDto: UpdateCarSpecDto): Promise<CarSpec>;
    remove(id: number): Promise<void>;
    findByCarId(carId: number): Promise<CarSpec[]>;
}
