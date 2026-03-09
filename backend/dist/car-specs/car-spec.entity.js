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
exports.CarSpec = void 0;
const typeorm_1 = require("typeorm");
const cars_entity_1 = require("../cars/cars.entity");
let CarSpec = class CarSpec {
    id;
    carId;
    car;
    specName;
    specValue;
};
exports.CarSpec = CarSpec;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], CarSpec.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "car_id" }),
    __metadata("design:type", Number)
], CarSpec.prototype, "carId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cars_entity_1.Car, (car) => car.specs, { onDelete: "CASCADE" }),
    (0, typeorm_1.JoinColumn)({ name: "car_id" }),
    __metadata("design:type", cars_entity_1.Car)
], CarSpec.prototype, "car", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "spec_name", length: 100 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], CarSpec.prototype, "specName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "spec_value", type: "text" }),
    __metadata("design:type", String)
], CarSpec.prototype, "specValue", void 0);
exports.CarSpec = CarSpec = __decorate([
    (0, typeorm_1.Entity)("car_specs")
], CarSpec);
//# sourceMappingURL=car-spec.entity.js.map