import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  UseGuards,
} from "@nestjs/common";
import { PaymentsService } from "./payments.service";
import { CreatePaymentDto } from "./dto/create-payment.dto";
import { UpdatePaymentDto } from "./dto/update-payment.dto";
import { Payment, PaymentType } from "./payment.entity";
import { JwtAuthGuard } from "src/auth/jwt.guard";
import { CurrentUser } from "src/common/decorators/current-user.decorator";

@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Body() createDto: CreatePaymentDto,
    @CurrentUser() userId: number, // ← получаем ID
  ) {
    return this.paymentsService.create(createDto, userId);
  }

  @Get()
  findAll(): Promise<Payment[]> {
    return this.paymentsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<Payment> {
    return this.paymentsService.findOne(id);
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard)
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdatePaymentDto,
    @CurrentUser() userId: number,
  ) {
    return this.paymentsService.update(id, updateDto, userId);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard)
  remove(@Param("id", ParseIntPipe) id: number, @CurrentUser() userId: number) {
    return this.paymentsService.remove(id, userId);
  }

  @Get("deal/:dealId")
  findByDealId(
    @Param("dealId", ParseIntPipe) dealId: number,
  ): Promise<Payment[]> {
    return this.paymentsService.findByDealId(dealId);
  }

  @Get("type/:paymentType")
  findByType(
    @Param("paymentType") paymentType: PaymentType,
  ): Promise<Payment[]> {
    return this.paymentsService.findByType(paymentType);
  }
}
