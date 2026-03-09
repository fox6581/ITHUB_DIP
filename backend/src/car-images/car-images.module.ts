import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CarImage } from "./car-image.entity";
import { CarImagesService } from "./car-images.service";
import { CarImagesController } from "./car-images.controller";
import { Car } from "../cars/cars.entity";

@Module({
  imports: [TypeOrmModule.forFeature([CarImage, Car])],
  providers: [CarImagesService],
  controllers: [CarImagesController],
  exports: [CarImagesService],
})
export class CarImagesModule {}
