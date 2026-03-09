import { IsInt, IsNumber, IsDate, IsEnum } from "class-validator";
import { Type } from "class-transformer";
import { PaymentType } from "../payment.entity";

export class CreatePaymentDto {
  @IsInt()
  dealId: number;

  @IsNumber()
  amount: number;

  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsEnum(PaymentType)
  paymentType: PaymentType;
}
