import { CarImagesService } from "./car-images.service";
import { CreateCarImageDto } from "./dto/create-car-image.dto";
import { UpdateCarImageDto } from "./dto/update-car-image.dto";
import { CarImage } from "./car-image.entity";
export declare class CarImagesController {
    private readonly carImagesService;
    constructor(carImagesService: CarImagesService);
    uploadImage(file: Express.Multer.File, createDto: CreateCarImageDto): Promise<CarImage>;
    findAll(): Promise<CarImage[]>;
    findOne(id: number): Promise<CarImage>;
    update(id: number, updateDto: UpdateCarImageDto): Promise<CarImage>;
    remove(id: number): Promise<void>;
    findByCarId(carId: number): Promise<CarImage[]>;
}
