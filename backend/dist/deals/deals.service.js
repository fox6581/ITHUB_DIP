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
exports.DealsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const deal_entity_1 = require("./deal.entity");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let DealsService = class DealsService {
    dealRepository;
    auditLogsService;
    constructor(dealRepository, auditLogsService) {
        this.dealRepository = dealRepository;
        this.auditLogsService = auditLogsService;
    }
    async create(createDto, userId) {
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
    async update(id, updateDto, userId) {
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
    async remove(id, userId) {
        const result = await this.dealRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Deal with ID ${id} not found`);
        }
        await this.auditLogsService.create({
            userId,
            action: `Удалил сделку #${id}`,
            entityType: "deal",
            entityId: id,
        });
    }
    async findAll() {
        return await this.dealRepository.find({
            relations: ["car", "client", "manager"],
        });
    }
    async findOne(id) {
        const deal = await this.dealRepository.findOne({
            where: { id },
            relations: ["car", "client", "manager"],
        });
        if (!deal)
            throw new common_1.NotFoundException(`Deal with ID ${id} not found`);
        return deal;
    }
    async findByStatus(status) {
        return await this.dealRepository.find({
            where: { status },
            relations: ["car", "client", "manager"],
        });
    }
    async findByCarId(carId) {
        return await this.dealRepository.find({
            where: { carId },
            relations: ["client", "manager"],
        });
    }
};
exports.DealsService = DealsService;
exports.DealsService = DealsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(deal_entity_1.Deal)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        audit_logs_service_1.AuditLogsService])
], DealsService);
//# sourceMappingURL=deals.service.js.map