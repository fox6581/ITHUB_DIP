// requests.module.ts
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Request } from "./request.entity";
import { RequestsService } from "./requests.service";
import { RequestsController } from "./requests.controller";
import { Car } from "../cars/cars.entity";
import { AuditLogsModule } from "src/audit-logs/audit-logs.module";

@Module({
  imports: [TypeOrmModule.forFeature([Request, Car]), AuditLogsModule],
  providers: [RequestsService],
  controllers: [RequestsController],
  exports: [RequestsService],
})
export class RequestsModule {}
