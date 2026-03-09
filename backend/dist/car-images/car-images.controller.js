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
exports.CarImagesController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const car_images_service_1 = require("./car-images.service");
const create_car_image_dto_1 = require("./dto/create-car-image.dto");
const update_car_image_dto_1 = require("./dto/update-car-image.dto");
const imageFileFilter = (req, file, callback) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
        return callback(new Error("Only image files (jpg, jpeg, png, gif) are allowed!"), false);
    }
    callback(null, true);
};
const editFileName = (req, file, callback) => {
    const name = file.originalname.split(".")[0].replace(/\s+/g, "-");
    const fileExtName = (0, path_1.extname)(file.originalname);
    const randomName = Array(4)
        .fill(null)
        .map(() => Math.round(Math.random() * 16).toString(16))
        .join("");
    callback(null, `${name}-${randomName}${fileExtName}`);
};
let CarImagesController = class CarImagesController {
    carImagesService;
    constructor(carImagesService) {
        this.carImagesService = carImagesService;
    }
    async uploadImage(file, createDto) {
        if (!file) {
            throw new common_1.BadRequestException("Image file is required");
        }
        const imageUrl = `/uploads/${file.filename}`;
        return this.carImagesService.create({
            ...createDto,
            imageUrl,
        });
    }
    findAll() {
        return this.carImagesService.findAll();
    }
    findOne(id) {
        return this.carImagesService.findOne(id);
    }
    update(id, updateDto) {
        return this.carImagesService.update(id, updateDto);
    }
    remove(id) {
        return this.carImagesService.remove(id);
    }
    findByCarId(carId) {
        return this.carImagesService.findByCarId(carId);
    }
};
exports.CarImagesController = CarImagesController;
__decorate([
    (0, common_1.Post)("upload"),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)("image", {
        storage: (0, multer_1.diskStorage)({
            destination: "./uploads",
            filename: editFileName,
        }),
        fileFilter: imageFileFilter,
        limits: { fileSize: Infinity },
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)(new common_1.ValidationPipe({ transform: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_car_image_dto_1.CreateCarImageDto]),
    __metadata("design:returntype", Promise)
], CarImagesController.prototype, "uploadImage", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CarImagesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarImagesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_car_image_dto_1.UpdateCarImageDto]),
    __metadata("design:returntype", Promise)
], CarImagesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    __param(0, (0, common_1.Param)("id", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarImagesController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)("car/:carId"),
    __param(0, (0, common_1.Param)("carId", common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CarImagesController.prototype, "findByCarId", null);
exports.CarImagesController = CarImagesController = __decorate([
    (0, common_1.Controller)("car-images"),
    __metadata("design:paramtypes", [car_images_service_1.CarImagesService])
], CarImagesController);
//# sourceMappingURL=car-images.controller.js.map