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
exports.TestDrivesController = void 0;
const common_1 = require("@nestjs/common");
const test_drives_service_1 = require("./test-drives.service");
const create_test_drive_dto_1 = require("./dto/create-test-drive.dto");
const update_test_drive_dto_1 = require("./dto/update-test-drive.dto");
const test_drive_entity_1 = require("./test-drive.entity");
let TestDrivesController = class TestDrivesController {
    testDrivesService;
    constructor(testDrivesService) {
        this.testDrivesService = testDrivesService;
    }
    create(createDto) {
        return this.testDrivesService.create(createDto);
    }
    findAll() {
        return this.testDrivesService.findAll();
    }
    findOne(id) {
        return this.testDrivesService.findOne(id);
    }
    update(id, updateDto) {
        return this.testDrivesService.update(id, updateDto);
    }
    remove(id) {
        return this.testDrivesService.remove(id);
    }
    findByResult(result) {
        return this.testDrivesService.findByResult(result);
    }
    findByCarId(carId) {
        return this.testDrivesService.findByCarId(carId);
    }
    findUpcoming() {
        return this.testDrivesService.findUpcoming();
    }
};
exports.TestDrivesController = TestDrivesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_test_drive_dto_1.CreateTestDriveDto]),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_test_drive_dto_1.UpdateTestDriveDto]),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)("result/:result"),
    __param(0, (0, common_1.Param)("result")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "findByResult", null);
__decorate([
    (0, common_1.Get)("car/:carId"),
    __param(0, (0, common_1.Param)("carId", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "findByCarId", null);
__decorate([
    (0, common_1.Get)("upcoming"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TestDrivesController.prototype, "findUpcoming", null);
exports.TestDrivesController = TestDrivesController = __decorate([
    (0, common_1.Controller)("test-drives"),
    __metadata("design:paramtypes", [test_drives_service_1.TestDrivesService])
], TestDrivesController);
//# sourceMappingURL=test-drives.controller.js.map