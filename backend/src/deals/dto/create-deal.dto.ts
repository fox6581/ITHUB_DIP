import { IsInt, IsNumber, IsEnum, IsOptional } from "class-validator";
import { PaymentMethod, DealStatus } from "../deal.entity";

export class CreateDealDto {
  @IsInt()
  carId: number;

  @IsInt()
  clientId: number;

  @IsInt()
  managerId: number;

  @IsNumber()
  priceFinal: number;

  @IsEnum(PaymentMethod)
  @IsOptional()
  paymentMethod?: PaymentMethod = PaymentMethod.CASH;

  @IsEnum(DealStatus)
  @IsOptional()
  status?: DealStatus = DealStatus.PENDING;
}
