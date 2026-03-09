// src/cars/cars.module.ts
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Car } from "./cars.entity";
import { User } from "../users/users.entity"; // ← добавьте эту строку
import { CarsService } from "./cars.service";
import { CarsController } from "./cars.controller";
import { AuditLogsModule } from "../audit-logs/audit-logs.module";

@Module({
  imports: [TypeOrmModule.forFeature([Car, User]), AuditLogsModule], // ← добавьте User сюда
  controllers: [CarsController],
  providers: [CarsService],
  exports: [CarsService],
})
export class CarsModule {}
