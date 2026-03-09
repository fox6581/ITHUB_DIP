"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./payment.entity");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let PaymentsService = class PaymentsService {
    paymentRepository;
    auditLogsService;
    constructor(paymentRepository, auditLogsService) {
        this.paymentRepository = paymentRepository;
        this.auditLogsService = auditLogsService;
    }
    async create(createDto, userId) {
        const payment = this.paymentRepository.create(createDto);
        const savedPayment = await this.paymentRepository.save(payment);
        await this.auditLogsService.create({
            userId,
            action: `Создал платёж на сумму ${savedPayment.amount} ₽`,
            entityType: "payment",
            entityId: savedPayment.id,
        });
        return savedPayment;
    }
    async findAll() {
        return await this.paymentRepository.find({
            relations: [
                "deal",
                "deal.car",
                "deal.client",
                "deal.manager",
            ],
        });
    }
    async findOne(id) {
        const payment = await this.paymentRepository.findOne({
            where: { id },
            relations: ["deal", "deal.car", "deal.client", "deal.manager"],
        });
        if (!payment)
            throw new common_1.NotFoundException(`Payment with ID ${id} not found`);
        return payment;
    }
    async update(id, updateDto, userId) {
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
    async remove(id, userId) {
        const result = await this.paymentRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Payment with ID ${id} not found`);
        }
        await this.auditLogsService.create({
            userId,
            action: `Удалил платёж #${id}`,
            entityType: "payment",
            entityId: id,
        });
    }
    async findByDealId(dealId) {
        return await this.paymentRepository.find({
            where: { dealId },
            order: { date: "ASC" },
        });
    }
    async findByType(paymentType) {
        return await this.paymentRepository.find({
            where: { paymentType },
            relations: ["deal"],
        });
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        audit_logs_service_1.AuditLogsService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map