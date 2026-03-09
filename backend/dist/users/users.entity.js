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
exports.User = void 0;
const cars_entity_1 = require("../cars/cars.entity");
const typeorm_1 = require("typeorm");
const role_entity_1 = require("../roles/role.entity");
const deal_entity_1 = require("../deals/deal.entity");
const test_drive_entity_1 = require("../test-drives/test-drive.entity");
const audit_log_entity_1 = require("../audit-logs/audit-log.entity");
let User = class User {
    id;
    email;
    name;
    password;
    phone;
    createdAt;
    updatedAt;
    roles;
    cars;
    clientDeals;
    managerDeals;
    testDrivesAsClient;
    testDrivesAsManager;
    auditLogs;
};
exports.User = User;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], User.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true, unique: true }),
    __metadata("design:type", String)
], User.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], User.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], User.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => role_entity_1.Role, (role) => role.users, { eager: true }),
    (0, typeorm_1.JoinTable)({
        name: "user_roles",
        joinColumn: { name: "user_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "role_id", referencedColumnName: "id" },
    }),
    __metadata("design:type", Array)
], User.prototype, "roles", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => cars_entity_1.Car, (car) => car.createdBy),
    __metadata("design:type", Array)
], User.prototype, "cars", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => deal_entity_1.Deal, (deal) => deal.client),
    __metadata("design:type", Array)
], User.prototype, "clientDeals", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => deal_entity_1.Deal, (deal) => deal.manager),
    __metadata("design:type", Array)
], User.prototype, "managerDeals", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => test_drive_entity_1.TestDrive, (testDrive) => testDrive.user),
    __metadata("design:type", Array)
], User.prototype, "testDrivesAsClient", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => test_drive_entity_1.TestDrive, (testDrive) => testDrive.manager),
    __metadata("design:type", Array)
], User.prototype, "testDrivesAsManager", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => audit_log_entity_1.AuditLog, (log) => log.user),
    __metadata("design:type", Array)
], User.prototype, "auditLogs", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)("users")
], User);
//# sourceMappingURL=users.entity.js.map