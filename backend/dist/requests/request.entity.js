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
exports.Request = exports.RequestStatus = void 0;
const cars_entity_1 = require("../cars/cars.entity");
const users_entity_1 = require("../users/users.entity");
const typeorm_1 = require("typeorm");
var RequestStatus;
(function (RequestStatus) {
    RequestStatus["NEW"] = "new";
    RequestStatus["IN_PROGRESS"] = "in_progress";
    RequestStatus["CONTACTED"] = "contacted";
    RequestStatus["REJECTED"] = "rejected";
    RequestStatus["CONVERTED"] = "converted";
})(RequestStatus || (exports.RequestStatus = RequestStatus = {}));
let Request = class Request {
    id;
    carId;
    name;
    phone;
    comment;
    createdAt;
    updatedAt;
    status;
    managerId;
    manager;
    statusComment;
    car;
};
exports.Request = Request;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Request.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "car_id" }),
    __metadata("design:type", Number)
], Request.prototype, "carId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Request.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Request.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Request.prototype, "comment", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: "created_at" }),
    __metadata("design:type", Date)
], Request.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: "updated_at" }),
    __metadata("design:type", Date)
], Request.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: "enum",
        enum: RequestStatus,
        default: RequestStatus.NEW,
    }),
    __metadata("design:type", String)
], Request.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "manager_id", nullable: true }),
    __metadata("design:type", Number)
], Request.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: "manager_id" }),
    __metadata("design:type", users_entity_1.User)
], Request.prototype, "manager", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: "status_comment", nullable: true }),
    __metadata("design:type", String)
], Request.prototype, "statusComment", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cars_entity_1.Car),
    (0, typeorm_1.JoinColumn)({ name: "car_id" }),
    __metadata("design:type", cars_entity_1.Car)
], Request.prototype, "car", void 0);
exports.Request = Request = __decorate([
    (0, typeorm_1.Entity)("requests")
], Request);
//# sourceMappingURL=request.entity.js.map