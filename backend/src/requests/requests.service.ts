import { BadRequestException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateRequestDto } from "./dto/create-request.dto";
import { UpdateRequestStatusDto } from "./dto/update-request-status.dto";
import { Request, RequestStatus } from "./request.entity";
import { AuditLogsService } from "../audit-logs/audit-logs.service";

@Injectable()
export class RequestsService {
  private readonly REQUEST_STATUS_LABELS: Record<string, string> = {
    new: "Новая",
    in_progress: "В работе",
    contacted: "Связались",
    rejected: "Отклонена",
    converted: "Переведена в сделку",
  };

  constructor(
    @InjectRepository(Request)
    private readonly requestRepository: Repository<Request>,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  create(createDto: CreateRequestDto) {
    const request = this.requestRepository.create({
      carId: createDto.carId,
      name: createDto.name,
      phone: createDto.phone,
      comment: createDto.comment,
      status: RequestStatus.NEW,
    });
    return this.requestRepository.save(request);
  }

  async updateStatus(
    id: number,
    updateDto: UpdateRequestStatusDto,
    managerId: number,
  ) {
    const request = await this.requestRepository.findOneBy({ id });
    if (!request) throw new BadRequestException("Заявка не найдена");

    request.status = updateDto.status;
    request.managerId = managerId;
    request.statusComment = updateDto.statusComment;
    request.updatedAt = new Date();

    const saved = await this.requestRepository.save(request);

    await this.auditLogsService.create({
      userId: managerId,
      action: `Изменил статус заявки #${id} на "${
        this.REQUEST_STATUS_LABELS[updateDto.status] || updateDto.status
      }"`,
      entityType: "request",
      entityId: id,
    });

    return saved;
  }

  findAll() {
    return this.requestRepository.find({
      relations: ["car", "manager"],
    });
  }
}
