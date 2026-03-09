import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Get,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  ValidationPipe,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "path";
import { Request } from "express";

// Типы для Multer (обход отсутствия FileNameCallback)
type MulterFile = Express.Multer.File;
type FileFilterCallback = (error: Error | null, acceptFile: boolean) => void;
type FileNameCallback = (error: Error | null, filename: string) => void;

import { CarImagesService } from "./car-images.service";
import { CreateCarImageDto } from "./dto/create-car-image.dto";
import { UpdateCarImageDto } from "./dto/update-car-image.dto";
import { CarImage } from "./car-image.entity";

// Валидация файла — используем обычный Error
const imageFileFilter = (
  req: Request,
  file: MulterFile,
  callback: FileFilterCallback,
) => {
  if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
    // Multer принимает только Error, не HttpException
    return callback(
      new Error("Only image files (jpg, jpeg, png, gif) are allowed!"),
      false,
    );
  }
  callback(null, true);
};

// Генерация имени файла
const editFileName = (
  req: Request,
  file: MulterFile,
  callback: FileNameCallback,
) => {
  const name = file.originalname.split(".")[0].replace(/\s+/g, "-");
  const fileExtName = extname(file.originalname);
  const randomName = Array(4)
    .fill(null)
    .map(() => Math.round(Math.random() * 16).toString(16))
    .join("");
  callback(null, `${name}-${randomName}${fileExtName}`);
};

@Controller("car-images")
export class CarImagesController {
  constructor(private readonly carImagesService: CarImagesService) {}

  @Post("upload")
  @UseInterceptors(
    FileInterceptor("image", {
      storage: diskStorage({
        destination: "./uploads",
        filename: editFileName,
      }),
      fileFilter: imageFileFilter,
      limits: { fileSize: Infinity },
    }),
  )
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
    @Body(new ValidationPipe({ transform: true })) createDto: CreateCarImageDto, // ← здесь!
  ) {
    if (!file) {
      throw new BadRequestException("Image file is required");
    }

    const imageUrl = `/uploads/${file.filename}`;

    return this.carImagesService.create({
      ...createDto,
      imageUrl,
    });
  }

  @Get()
  findAll(): Promise<CarImage[]> {
    return this.carImagesService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<CarImage> {
    return this.carImagesService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdateCarImageDto,
  ): Promise<CarImage> {
    return this.carImagesService.update(id, updateDto);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.carImagesService.remove(id);
  }

  @Get("car/:carId")
  findByCarId(
    @Param("carId", ParseIntPipe) carId: number,
  ): Promise<CarImage[]> {
    return this.carImagesService.findByCarId(carId);
  }
}
