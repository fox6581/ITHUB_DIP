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
import { DealsService } from "./deals.service";
import { CreateDealDto } from "./dto/create-deal.dto";
import { UpdateDealDto } from "./dto/update-deal.dto";
import { Deal, DealStatus } from "./deal.entity";
import { JwtAuthGuard } from "src/auth/jwt.guard";
import { CurrentUser } from "src/common/decorators/current-user.decorator";

@Controller("deals")
export class DealsController {
  constructor(private readonly dealsService: DealsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createDto: CreateDealDto, @CurrentUser() userId: number) {
    return this.dealsService.create(createDto, userId);
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard)
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdateDealDto,
    @CurrentUser() userId: number,
  ) {
    return this.dealsService.update(id, updateDto, userId);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard)
  remove(@Param("id", ParseIntPipe) id: number, @CurrentUser() userId: number) {
    return this.dealsService.remove(id, userId);
  }

  @Get()
  findAll(): Promise<Deal[]> {
    return this.dealsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<Deal> {
    return this.dealsService.findOne(id);
  }

  @Get("status/:status")
  findByStatus(@Param("status") status: DealStatus): Promise<Deal[]> {
    return this.dealsService.findByStatus(status);
  }

  @Get("car/:carId")
  findByCarId(@Param("carId", ParseIntPipe) carId: number): Promise<Deal[]> {
    return this.dealsService.findByCarId(carId);
  }
}
