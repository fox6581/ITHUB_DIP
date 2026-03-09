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
exports.Payment = exports.PaymentType = void 0;
const typeorm_1 = require("typeorm");
const deal_entity_1 = require("../deals/deal.entity");
var PaymentType;
(function (PaymentType) {
    PaymentType["DEPOSIT"] = "deposit";
    PaymentType["FINAL"] = "final";
    PaymentType["REFUND"] = "refund";
})(PaymentType || (exports.PaymentType = PaymentType = {}));
let Payment = class Payment {
    id;
    dealId;
    deal;
    amount;
    date;
    paymentType;
    createdAt;
};
exports.Payment = Payment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Payment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "deal_id" }),
    __metadata("design:type", Number)
], Payment.prototype, "dealId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => deal_entity_1.Deal, (deal) => deal.payments, { onDelete: "RESTRICT" }),
    (0, typeorm_1.JoinColumn)({ name: "deal_id" }),
    __metadata("design:type", deal_entity_1.Deal)
], Payment.prototype, "deal", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "amount", type: "decimal", precision: 12, scale: 2 }),
    __metadata("design:type", Number)
], Payment.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "date", type: "timestamp" }),
    __metadata("design:type", Date)
], Payment.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: "payment_type",
        type: "enum",
        enum: PaymentType,
        default: PaymentType.DEPOSIT,
    }),
    __metadata("design:type", String)
], Payment.prototype, "paymentType", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: "created_at" }),
    __metadata("design:type", Date)
], Payment.prototype, "createdAt", void 0);
exports.Payment = Payment = __decorate([
    (0, typeorm_1.Entity)("payments"),
    (0, typeorm_1.Index)(["dealId"]),
    (0, typeorm_1.Index)(["date"])
], Payment);
//# sourceMappingURL=payment.entity.js.map