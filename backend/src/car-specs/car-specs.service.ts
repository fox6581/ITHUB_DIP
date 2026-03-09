import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CarSpec } from "./car-spec.entity";
import { CreateCarSpecDto } from "./dto/create-car-spec.dto";
import { UpdateCarSpecDto } from "./dto/update-car-spec.dto";

@Injectable()
export class CarSpecsService {
  constructor(
    @InjectRepository(CarSpec)
    private readonly carSpecRepository: Repository<CarSpec>,
  ) {}

  async create(createDto: CreateCarSpecDto): Promise<CarSpec> {
    const spec = this.carSpecRepository.create(createDto);
    return await this.carSpecRepository.save(spec);
  }

  async findAll(): Promise<CarSpec[]> {
    return await this.carSpecRepository.find({ relations: ["car"] });
  }

  async findOne(id: number): Promise<CarSpec> {
    const spec = await this.carSpecRepository.findOne({
      where: { id },
      relations: ["car"],
    });
    if (!spec) throw new NotFoundException(`Spec with ID ${id} not found`);
    return spec;
  }

  async update(id: number, updateDto: UpdateCarSpecDto): Promise<CarSpec> {
    await this.carSpecRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.carSpecRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Spec with ID ${id} not found`);
    }
  }

  // Доп: получить характеристики по carId
  async findByCarId(carId: number): Promise<CarSpec[]> {
    return await this.carSpecRepository.find({
      where: { carId },
      order: { id: "ASC" },
    });
  }
}
