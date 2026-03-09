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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestDrive = exports.TestDriveResult = void 0;
const typeorm_1 = require("typeorm");
const cars_entity_1 = require("../cars/cars.entity");
const users_entity_1 = require("../users/users.entity");
var TestDriveResult;
(function (TestDriveResult) {
    TestDriveResult["SCHEDULED"] = "scheduled";
    TestDriveResult["COMPLETED"] = "completed";
    TestDriveResult["CANCELED"] = "canceled";
})(TestDriveResult || (exports.TestDriveResult = TestDriveResult = {}));
let TestDrive = class TestDrive {
    id;
    carId;
    car;
    userId;
    user;
    managerId;
    manager;
    date;
    result;
    comment;
    createdAt;
    updatedAt;
};
exports.TestDrive = TestDrive;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], TestDrive.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "car_id" }),
    __metadata("design:type", Number)
], TestDrive.prototype, "carId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cars_entity_1.Car, (car) => car.testDrives, { onDelete: "RESTRICT" }),
    (0, typeorm_1.JoinColumn)({ name: "car_id" }),
    __metadata("design:type", cars_entity_1.Car)
], TestDrive.prototype, "car", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "user_id" }),
    __metadata("design:type", Number)
], TestDrive.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.testDrivesAsClient, {
        onDelete: "RESTRICT",
    }),
    (0, typeorm_1.JoinColumn)({ name: "user_id" }),
    __metadata("design:type", users_entity_1.User)
], TestDrive.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "manager_id" }),
    __metadata("design:type", Number)
], TestDrive.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.testDrivesAsManager, {
        onDelete: "RESTRICT",
    }),
    (0, typeorm_1.JoinColumn)({ name: "manager_id" }),
    __metadata("design:type", users_entity_1.User)
], TestDrive.prototype, "manager", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "date", type: "timestamp" }),
    __metadata("design:type", Date)
], TestDrive.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: "result",
        type: "enum",
        enum: TestDriveResult,
        default: TestDriveResult.SCHEDULED,
    }),
    __metadata("design:type", String)
], TestDrive.prototype, "result", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "comment", type: "text", nullable: true }),
    __metadata("design:type", String)
], TestDrive.prototype, "comment", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: "created_at" }),
    __metadata("design:type", Date)
], TestDrive.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: "updated_at" }),
    __metadata("design:type", Date)
], TestDrive.prototype, "updatedAt", void 0);
exports.TestDrive = TestDrive = __decorate([
    (0, typeorm_1.Entity)("test_drives"),
    (0, typeorm_1.Index)(["carId", "userId", "managerId"]),
    (0, typeorm_1.Index)(["date"])
], TestDrive);
//# sourceMappingURL=test-drive.entity.js.map