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
exports.Deal = exports.DealStatus = exports.PaymentMethod = void 0;
const typeorm_1 = require("typeorm");
const cars_entity_1 = require("../cars/cars.entity");
const users_entity_1 = require("../users/users.entity");
const payment_entity_1 = require("../payments/payment.entity");
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["CASH"] = "cash";
    PaymentMethod["CREDIT"] = "credit";
    PaymentMethod["LEASING"] = "leasing";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
var DealStatus;
(function (DealStatus) {
    DealStatus["PENDING"] = "pending";
    DealStatus["APPROVED"] = "approved";
    DealStatus["REJECTED"] = "rejected";
    DealStatus["COMPLETED"] = "completed";
})(DealStatus || (exports.DealStatus = DealStatus = {}));
let Deal = class Deal {
    id;
    carId;
    car;
    clientId;
    client;
    managerId;
    manager;
    priceFinal;
    paymentMethod;
    status;
    createdAt;
    updatedAt;
    payments;
};
exports.Deal = Deal;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Deal.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "car_id" }),
    __metadata("design:type", Number)
], Deal.prototype, "carId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cars_entity_1.Car, (car) => car.deals, { onDelete: "RESTRICT" }),
    (0, typeorm_1.JoinColumn)({ name: "car_id" }),
    __metadata("design:type", cars_entity_1.Car)
], Deal.prototype, "car", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "client_id" }),
    __metadata("design:type", Number)
], Deal.prototype, "clientId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.clientDeals, { onDelete: "RESTRICT" }),
    (0, typeorm_1.JoinColumn)({ name: "client_id" }),
    __metadata("design:type", users_entity_1.User)
], Deal.prototype, "client", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "manager_id" }),
    __metadata("design:type", Number)
], Deal.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.managerDeals, { onDelete: "RESTRICT" }),
    (0, typeorm_1.JoinColumn)({ name: "manager_id" }),
    __metadata("design:type", users_entity_1.User)
], Deal.prototype, "manager", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "price_final", type: "decimal", precision: 12, scale: 2 }),
    __metadata("design:type", Number)
], Deal.prototype, "priceFinal", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: "payment_method",
        type: "enum",
        enum: PaymentMethod,
        default: PaymentMethod.CASH,
    }),
    __metadata("design:type", String)
], Deal.prototype, "paymentMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: "status",
        type: "enum",
        enum: DealStatus,
        default: DealStatus.PENDING,
    }),
    __metadata("design:type", String)
], Deal.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: "created_at" }),
    __metadata("design:type", Date)
], Deal.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: "updated_at" }),
    __metadata("design:type", Date)
], Deal.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => payment_entity_1.Payment, (payment) => payment.deal),
    __metadata("design:type", Array)
], Deal.prototype, "payments", void 0);
exports.Deal = Deal = __decorate([
    (0, typeorm_1.Entity)("deals"),
    (0, typeorm_1.Index)(["carId", "clientId", "managerId"])
], Deal);
//# sourceMappingURL=deal.entity.js.map