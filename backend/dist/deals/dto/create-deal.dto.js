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
exports.CreateDealDto = void 0;
const class_validator_1 = require("class-validator");
const deal_entity_1 = require("../deal.entity");
class CreateDealDto {
    carId;
    clientId;
    managerId;
    priceFinal;
    paymentMethod = deal_entity_1.PaymentMethod.CASH;
    status = deal_entity_1.DealStatus.PENDING;
}
exports.CreateDealDto = CreateDealDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateDealDto.prototype, "carId", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateDealDto.prototype, "clientId", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateDealDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateDealDto.prototype, "priceFinal", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(deal_entity_1.PaymentMethod),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDealDto.prototype, "paymentMethod", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(deal_entity_1.DealStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateDealDto.prototype, "status", void 0);
//# sourceMappingURL=create-deal.dto.js.map