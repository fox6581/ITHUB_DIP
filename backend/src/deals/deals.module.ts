import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Deal } from "./deal.entity";
import { DealsService } from "./deals.service";
import { DealsController } from "./deals.controller";
import { Car } from "../cars/cars.entity";
import { User } from "../users/users.entity";
import { AuditLogsModule } from "src/audit-logs/audit-logs.module";

@Module({
  imports: [TypeOrmModule.forFeature([Deal, Car, User]), AuditLogsModule],
  providers: [DealsService],
  controllers: [DealsController],
  exports: [DealsService],
})
export class DealsModule {}
