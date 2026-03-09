// src/cars/cars.service.ts
// src/cars/cars.service.ts
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, FindOptionsWhere, Like, Between } from "typeorm";
import { Car, CarStatus } from "./cars.entity";
import { User } from "../users/users.entity"; // ← убедитесь, что импортировано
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

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(Car)
    private readonly carRepository: Repository<Car>,
    @InjectRepository(User) // ← внедряем UserRepository
    private readonly userRepository: Repository<User>,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createCarDto: CreateCarDto, userId: number): Promise<Car> {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const car = this.carRepository.create({
      ...createCarDto,
      createdBy: user,
    });

    const savedCar = await this.carRepository.save(car); // ← сохраняем один раз

    await this.auditLogsService.create({
      userId,
      action: `Создал автомобиль ${savedCar.brand} ${savedCar.model} (${savedCar.year})`,
      entityType: "car",
      entityId: savedCar.id,
    });

    return savedCar; // ← возвращаем уже сохранённый объект
  }

  async findAll(filters?: CarFilter): Promise<Car[]> {
    const where: FindOptionsWhere<Car> = {};

    if (filters?.brand) {
      where.brand = Like(`%${filters.brand}%`);
    }

    if (filters?.model) {
      where.model = Like(`%${filters.model}%`);
    }

    if (filters?.year) {
      where.year = filters.year;
    }

    if (filters?.minPrice || filters?.maxPrice) {
      where.price = Between(
        filters.minPrice || 0,
        filters.maxPrice || Number.MAX_SAFE_INTEGER,
      );
    }

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.color) {
      where.color = filters.color;
    }

    return await this.carRepository.find({
      where,
      relations: ["createdBy"],
      order: { createdAt: "DESC" },
    });
  }
  async findOne(id: number): Promise<Car> {
    const car = await this.carRepository.findOne({
      where: { id },
      relations: ["createdBy", "images", "specs"], // ← добавили specs
    });
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    return car;
  }

  async update(
    id: number,
    updateCarDto: UpdateCarDto,
    userId: number,
  ): Promise<Car> {
    const car = await this.findOne(id);
    const updatedCar = this.carRepository.merge(car, updateCarDto);
    const savedCar = await this.carRepository.save(updatedCar);

    await this.auditLogsService.create({
      userId,
      action: `Обновил автомобиль ${car.brand} ${car.model} (ID: ${id})`,
      entityType: "car",
      entityId: id,
    });

    return savedCar;
  }

  async remove(id: number, userId: number): Promise<void> {
    const result = await this.carRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Car with ID ${id} not found`);
    }
    await this.auditLogsService.create({
      userId,
      action: `Удалил автомобиль (ID: ${id})`,
      entityType: "car",
      entityId: id,
    });
  }

  async updateStatus(id: number, status: CarStatus): Promise<Car> {
    const car = await this.findOne(id);
    car.status = status;
    return await this.carRepository.save(car);
  }

  async findByStatus(status: CarStatus): Promise<Car[]> {
    return await this.carRepository.find({
      where: { status },
      relations: ["createdBy"],
    });
  }
}
