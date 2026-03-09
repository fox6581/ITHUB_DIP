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
exports.Car = exports.CarStatus = void 0;
const typeorm_1 = require("typeorm");
const users_entity_1 = require("../users/users.entity");
const car_image_entity_1 = require("../car-images/car-image.entity");
const car_spec_entity_1 = require("../car-specs/car-spec.entity");
const deal_entity_1 = require("../deals/deal.entity");
const test_drive_entity_1 = require("../test-drives/test-drive.entity");
var CarStatus;
(function (CarStatus) {
    CarStatus["AVAILABLE"] = "available";
    CarStatus["SOLD"] = "sold";
    CarStatus["RESERVED"] = "reserved";
})(CarStatus || (exports.CarStatus = CarStatus = {}));
let Car = class Car {
    id;
    brand;
    model;
    year;
    price;
    mileage;
    color;
    status;
    description;
    createdBy;
    createdAt;
    images;
    specs;
    deals;
    testDrives;
};
exports.Car = Car;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Car.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", length: 100 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], Car.prototype, "brand", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", length: 100 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], Car.prototype, "model", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int" }),
    __metadata("design:type", Number)
], Car.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "decimal", precision: 12, scale: 2 }),
    __metadata("design:type", Number)
], Car.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "int", nullable: true }),
    __metadata("design:type", Number)
], Car.prototype, "mileage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "varchar", length: 50, nullable: true }),
    __metadata("design:type", String)
], Car.prototype, "color", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: CarStatus,
        default: CarStatus.AVAILABLE,
    }),
    __metadata("design:type", String)
], Car.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "text", nullable: true }),
    __metadata("design:type", String)
], Car.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.cars, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "created_by" }),
    __metadata("design:type", users_entity_1.User)
], Car.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: "created_at" }),
    __metadata("design:type", Date)
], Car.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => car_image_entity_1.CarImage, (image) => image.car, { cascade: true }),
    __metadata("design:type", Array)
], Car.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => car_spec_entity_1.CarSpec, (spec) => spec.car, { cascade: true }),
    __metadata("design:type", Array)
], Car.prototype, "specs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => deal_entity_1.Deal, (deal) => deal.car),
    __metadata("design:type", Array)
], Car.prototype, "deals", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => test_drive_entity_1.TestDrive, (testDrive) => testDrive.car),
    __metadata("design:type", Array)
], Car.prototype, "testDrives", void 0);
exports.Car = Car = __decorate([
    (0, typeorm_1.Entity)("cars")
], Car);
//# sourceMappingURL=cars.entity.js.map