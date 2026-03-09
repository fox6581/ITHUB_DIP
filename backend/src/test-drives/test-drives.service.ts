import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { MoreThan, Repository } from "typeorm";
import { TestDrive, TestDriveResult } from "./test-drive.entity";
import { CreateTestDriveDto } from "./dto/create-test-drive.dto";
import { UpdateTestDriveDto } from "./dto/update-test-drive.dto";

@Injectable()
export class TestDrivesService {
  constructor(
    @InjectRepository(TestDrive)
    private readonly testDriveRepository: Repository<TestDrive>,
  ) {}

  async create(createDto: CreateTestDriveDto): Promise<TestDrive> {
    const testDrive = this.testDriveRepository.create(createDto);
    return await this.testDriveRepository.save(testDrive);
  }

  async findAll(): Promise<TestDrive[]> {
    return await this.testDriveRepository.find({
      relations: ["car", "user", "manager"],
    });
  }

  async findOne(id: number): Promise<TestDrive> {
    const testDrive = await this.testDriveRepository.findOne({
      where: { id },
      relations: ["car", "user", "manager"],
    });
    if (!testDrive)
      throw new NotFoundException(`Test drive with ID ${id} not found`);
    return testDrive;
  }

  async update(id: number, updateDto: UpdateTestDriveDto): Promise<TestDrive> {
    await this.testDriveRepository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.testDriveRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Test drive with ID ${id} not found`);
    }
  }

  // Доп: получить тест-драйвы по результату
  async findByResult(result: TestDriveResult): Promise<TestDrive[]> {
    return await this.testDriveRepository.find({
      where: { result },
      relations: ["car", "user", "manager"],
    });
  }

  // Доп: получить тест-драйвы по машине
  async findByCarId(carId: number): Promise<TestDrive[]> {
    return await this.testDriveRepository.find({
      where: { carId },
      relations: ["user", "manager"],
    });
  }

  // Доп: получить будущие тест-драйвы
  async findUpcoming(): Promise<TestDrive[]> {
    const now = new Date();
    return await this.testDriveRepository.find({
      where: { date: MoreThan(now) },
      relations: ["car", "user", "manager"],
      order: { date: "ASC" },
    });
  }
}
