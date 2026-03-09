import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CarSpec } from "./car-spec.entity";
import { CarSpecsService } from "./car-specs.service";
import { CarSpecsController } from "./car-specs.controller";
import { Car } from "../cars/cars.entity";

@Module({
  imports: [TypeOrmModule.forFeature([CarSpec, Car])],
  providers: [CarSpecsService],
  controllers: [CarSpecsController],
  exports: [CarSpecsService],
})
export class CarSpecsModule {}
