import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Payment, PaymentType } from "./payment.entity";
import { CreatePaymentDto } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { AuditLogsService } from "src/audit-logs/audit-logs.service";

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    private readonly auditLogsService: AuditLogsService,
  ) {}

  async create(createDto: CreatePaymentDto, userId: number): Promise<Payment> {
    const payment = this.paymentRepository.create(createDto);
    const savedPayment = await this.paymentRepository.save(payment);

    // Записываем в аудит
    await this.auditLogsService.create({
      userId,
      action: `Создал платёж на сумму ${savedPayment.amount} ₽`,
      entityType: "payment",
      entityId: savedPayment.id,
    });

    return savedPayment;
  }

  async findAll(): Promise<Payment[]> {
    return await this.paymentRepository.find({
      relations: [
        "deal",
        "deal.car", // ← добавь
        "deal.client", // ← добавь
        "deal.manager", // ← добавь
      ],
    });
  }

  async findOne(id: number): Promise<Payment> {
    const payment = await this.paymentRepository.findOne({
      where: { id },
      relations: ["deal", "deal.car", "deal.client", "deal.manager"],
    });
    if (!payment)
      throw new NotFoundException(`Payment with ID ${id} not found`);
    return payment;
  }

  async update(
    id: number,
    updateDto: UpdatePaymentDto,
    userId: number,
  ): Promise<Payment> {
    await this.paymentRepository.update(id, updateDto);
    const updated = await this.findOne(id);

    await this.auditLogsService.create({
      userId,
      action: `Обновил платёж #${id}`,
      entityType: "payment",
      entityId: id,
    });

    return updated;
  }

  async remove(id: number, userId: number): Promise<void> {
    const result = await this.paymentRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }

    await this.auditLogsService.create({
      userId,
      action: `Удалил платёж #${id}`,
      entityType: "payment",
      entityId: id,
    });
  }

  // Доп: получить платежи по сделке
  async findByDealId(dealId: number): Promise<Payment[]> {
    return await this.paymentRepository.find({
      where: { dealId },
      order: { date: "ASC" },
    });
  }

  // Доп: получить платежи по типу
  async findByType(paymentType: PaymentType): Promise<Payment[]> {
    return await this.paymentRepository.find({
      where: { paymentType },
      relations: ["deal"],
    });
  }
}
