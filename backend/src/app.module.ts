import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { RolesModule } from "./roles/roles.module";
import { CarsModule } from "./cars/cars.module";
import { CarImagesModule } from "./car-images/car-images.module";
import { CarSpecsModule } from "./car-specs/car-specs.module";
import { DealsModule } from "./deals/deals.module";
import { TestDrivesModule } from "./test-drives/test-drives.module";
import { AuditLogsModule } from "./audit-logs/audit-logs.module";
import { PaymentsModule } from "./payments/payments.module";
import { RequestsModule } from "./requests/requests.module";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: "12345",
      database: "avtodip_db",
      autoLoadEntities: true,
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    CarsModule,
    CarImagesModule,
    CarSpecsModule,
    DealsModule,
    TestDrivesModule,
    AuditLogsModule,
    PaymentsModule,
    RequestsModule,
    RolesModule, // 🔹 RolesService доступен через импорт модуля
  ],
})
export class AppModule {}
