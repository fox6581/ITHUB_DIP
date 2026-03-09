import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Deal, DealStatus } from "./deal.entity";
import { CreateDealDto } from "./dto/create-deal.dto";
import { UpdateDealDto } from "./dto/update-deal.dto";
import { AuditLogsService } from "src/audit-logs/audit-logs.service";

@Injectable()
export class DealsService {
  constructor(
    @InjectRepository(Deal)
    private readonly dealRepository: Repository<Deal>,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createDto: CreateDealDto, userId: number): Promise<Deal> {
    const deal = this.dealRepository.create(createDto);
    const savedDeal = await this.dealRepository.save(deal);

    await this.auditLogsService.create({
      userId,
      action: `Создал сделку по автомобилю ${deal.carId}`,
      entityType: "deal",
      entityId: savedDeal.id,
    });

    return savedDeal;
  }

  async update(
    id: number,
    updateDto: UpdateDealDto,
    userId: number,
  ): Promise<Deal> {
    await this.dealRepository.update(id, updateDto);
    const updated = await this.findOne(id);

    await this.auditLogsService.create({
      userId,
      action: `Обновил сделку #${id}`,
      entityType: "deal",
      entityId: id,
    });

    return updated;
  }

  async remove(id: number, userId: number): Promise<void> {
    const result = await this.dealRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Deal with ID ${id} not found`);
    }

    await this.auditLogsService.create({
      userId,
      action: `Удалил сделку #${id}`,
      entityType: "deal",
      entityId: id,
    });
  }

  async findAll(): Promise<Deal[]> {
    return await this.dealRepository.find({
      relations: ["car", "client", "manager"],
    });
  }

  async findOne(id: number): Promise<Deal> {
    const deal = await this.dealRepository.findOne({
      where: { id },
      relations: ["car", "client", "manager"],
    });
    if (!deal) throw new NotFoundException(`Deal with ID ${id} not found`);
    return deal;
  }

  // Доп: получить сделки по статусу
  async findByStatus(status: DealStatus): Promise<Deal[]> {
    return await this.dealRepository.find({
      where: { status },
      relations: ["car", "client", "manager"],
    });
  }

  // Доп: получить сделки по машине
  async findByCarId(carId: number): Promise<Deal[]> {
    return await this.dealRepository.find({
      where: { carId },
      relations: ["client", "manager"],
    });
  }
}
