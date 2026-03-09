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
exports.CarSpecsController = void 0;
const common_1 = require("@nestjs/common");
const car_specs_service_1 = require("./car-specs.service");
const create_car_spec_dto_1 = require("./dto/create-car-spec.dto");
const update_car_spec_dto_1 = require("./dto/update-car-spec.dto");
let CarSpecsController = class CarSpecsController {
    carSpecsService;
    constructor(carSpecsService) {
        this.carSpecsService = carSpecsService;
    }
    create(createDto) {
        return this.carSpecsService.create(createDto);
    }
    findAll() {
        return this.carSpecsService.findAll();
    }
    findOne(id) {
        return this.carSpecsService.findOne(id);
    }
    update(id, updateDto) {
        return this.carSpecsService.update(id, updateDto);
    }
    remove(id) {
        return this.carSpecsService.remove(id);
    }
    findByCarId(carId) {
        return this.carSpecsService.findByCarId(carId);
    }
};
exports.CarSpecsController = CarSpecsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_car_spec_dto_1.CreateCarSpecDto]),
    __metadata("design:returntype", Promise)
], CarSpecsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarSpecsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarSpecsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_car_spec_dto_1.UpdateCarSpecDto]),
    __metadata("design:returntype", Promise)
], CarSpecsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarSpecsController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)("car/:carId"),
    __param(0, (0, common_1.Param)("carId", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarSpecsController.prototype, "findByCarId", null);
exports.CarSpecsController = CarSpecsController = __decorate([
    (0, common_1.Controller)("car-specs"),
    __metadata("design:paramtypes", [car_specs_service_1.CarSpecsService])
], CarSpecsController);
//# sourceMappingURL=car-specs.controller.js.map