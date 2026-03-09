import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CarImage } from "./car-image.entity";
import { CreateCarImageDto } from "./dto/create-car-image.dto";
import { UpdateCarImageDto } from "./dto/update-car-image.dto";

@Injectable()
export class CarImagesService {
  constructor(
    @InjectRepository(CarImage)
    private readonly carImageRepository: Repository<CarImage>,
  ) {}

  async create(createDto: CreateCarImageDto): Promise<CarImage> {
    const image = this.carImageRepository.create(createDto);
    return await this.carImageRepository.save(image);
  }

  async findAll(): Promise<CarImage[]> {
    return await this.carImageRepository.find({ relations: ["car"] });
  }

  async findOne(id: number): Promise<CarImage> {
    const image = await this.carImageRepository.findOne({
      where: { id },
      relations: ["car"],
    });
    if (!image) throw new NotFoundException(`Image with ID ${id} not found`);
    return image;
  }

  async update(id: number, updateDto: UpdateCarImageDto): Promise<CarImage> {
    await this.carImageRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.carImageRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Image with ID ${id} not found`);
    }
  }

  // Доп: получить изображения по carId
  async findByCarId(carId: number): Promise<CarImage[]> {
    return await this.carImageRepository.find({
      where: { carId },
      order: { isMain: "DESC", id: "ASC" }, // сначала главное
    });
  }
}
