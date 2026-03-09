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
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cars_entity_1 = require("./cars.entity");
const users_entity_1 = require("../users/users.entity");
const audit_logs_service_1 = require("../audit-logs/audit-logs.service");
let CarsService = class CarsService {
    carRepository;
    userRepository;
    auditLogsService;
    constructor(carRepository, userRepository, auditLogsService) {
        this.carRepository = carRepository;
        this.userRepository = userRepository;
        this.auditLogsService = auditLogsService;
    }
    async create(createCarDto, userId) {
        const user = await this.userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new common_1.NotFoundException(`User with ID ${userId} not found`);
        }
        const car = this.carRepository.create({
            ...createCarDto,
            createdBy: user,
        });
        const savedCar = await this.carRepository.save(car);
        await this.auditLogsService.create({
            userId,
            action: `Создал автомобиль ${savedCar.brand} ${savedCar.model} (${savedCar.year})`,
            entityType: "car",
            entityId: savedCar.id,
        });
        return savedCar;
    }
    async findAll(filters) {
        const where = {};
        if (filters?.brand) {
            where.brand = (0, typeorm_2.Like)(`%${filters.brand}%`);
        }
        if (filters?.model) {
            where.model = (0, typeorm_2.Like)(`%${filters.model}%`);
        }
        if (filters?.year) {
            where.year = filters.year;
        }
        if (filters?.minPrice || filters?.maxPrice) {
            where.price = (0, typeorm_2.Between)(filters.minPrice || 0, filters.maxPrice || Number.MAX_SAFE_INTEGER);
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
    async findOne(id) {
        const car = await this.carRepository.findOne({
            where: { id },
            relations: ["createdBy", "images", "specs"],
        });
        if (!car)
            throw new common_1.NotFoundException(`Car with ID ${id} not found`);
        return car;
    }
    async update(id, updateCarDto, userId) {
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
    async remove(id, userId) {
        const result = await this.carRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Car with ID ${id} not found`);
        }
        await this.auditLogsService.create({
            userId,
            action: `Удалил автомобиль (ID: ${id})`,
            entityType: "car",
            entityId: id,
        });
    }
    async updateStatus(id, status) {
        const car = await this.findOne(id);
        car.status = status;
        return await this.carRepository.save(car);
    }
    async findByStatus(status) {
        return await this.carRepository.find({
            where: { status },
            relations: ["createdBy"],
        });
    }
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cars_entity_1.Car)),
    __param(1, (0, typeorm_1.InjectRepository)(users_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        audit_logs_service_1.AuditLogsService])
], CarsService);
//# sourceMappingURL=cars.service.js.map