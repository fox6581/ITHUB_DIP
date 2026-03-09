import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { TestDrive } from "./test-drive.entity";
import { TestDrivesService } from "./test-drives.service";
import { TestDrivesController } from "./test-drives.controller";
import { Car } from "../cars/cars.entity";
import { User } from "../users/users.entity";

@Module({
  imports: [TypeOrmModule.forFeature([TestDrive, Car, User])],
  providers: [TestDrivesService],
  controllers: [TestDrivesController],
  exports: [TestDrivesService],
})
export class TestDrivesModule {}
