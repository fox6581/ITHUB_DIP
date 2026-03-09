import { Repository } from "typeorm";
import { CarImage } from "./car-image.entity";
import { CreateCarImageDto } from "./dto/create-car-image.dto";
import { UpdateCarImageDto } from "./dto/update-car-image.dto";
export declare class CarImagesService {
    private readonly carImageRepository;
    constructor(carImageRepository: Repository<CarImage>);
    create(createDto: CreateCarImageDto): Promise<CarImage>;
    findAll(): Promise<CarImage[]>;
    findOne(id: number): Promise<CarImage>;
    update(id: number, updateDto: UpdateCarImageDto): Promise<CarImage>;
    remove(id: number): Promise<void>;
    findByCarId(carId: number): Promise<CarImage[]>;
}
