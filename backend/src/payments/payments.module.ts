import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Payment } from "./payment.entity";
import { PaymentsService } from "./payments.service";
import { PaymentsController } from "./payments.controller";
import { Deal } from "../deals/deal.entity";
import { AuditLogsModule } from "src/audit-logs/audit-logs.module";

@Module({
  imports: [TypeOrmModule.forFeature([Payment, Deal]), AuditLogsModule],
  providers: [PaymentsService],
  controllers: [PaymentsController],
  exports: [PaymentsService],
})
export class PaymentsModule {}
