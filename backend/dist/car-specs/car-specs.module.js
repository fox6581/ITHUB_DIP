"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarSpecsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const car_spec_entity_1 = require("./car-spec.entity");
const car_specs_service_1 = require("./car-specs.service");
const car_specs_controller_1 = require("./car-specs.controller");
const cars_entity_1 = require("../cars/cars.entity");
let CarSpecsModule = class CarSpecsModule {
};
exports.CarSpecsModule = CarSpecsModule;
exports.CarSpecsModule = CarSpecsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([car_spec_entity_1.CarSpec, cars_entity_1.Car])],
        providers: [car_specs_service_1.CarSpecsService],
        controllers: [car_specs_controller_1.CarSpecsController],
        exports: [car_specs_service_1.CarSpecsService],
    })
], CarSpecsModule);
//# sourceMappingURL=car-specs.module.js.map