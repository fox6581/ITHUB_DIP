// src/cars/cars.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  HttpCode,
  UseGuards,
  HttpStatus,
} from "@nestjs/common";

// Or, using a single line:
import { CarsService, type CarFilter } from "./cars.service";
import { AuthGuard } from "@nestjs/passport";
import { Car, CarStatus } from "./cars.entity"; // Add this import
import { CreateCarDto } from "../dto/create-car.dto";
import { UpdateCarDto } from "../dto/update-car.dto";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "src/auth/jwt.guard";
@Controller("cars")
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post()
  @UseGuards(AuthGuard("jwt"))
  async create(
    @Body() createCarDto: CreateCarDto,
    @CurrentUser() userId: number, // ✅ типизировано, безопасно, чисто
  ) {
    console.log("🚀 Текущий пользователь ID:", userId); // ← ДОБАВЬ ЭТО
    return this.carsService.create(createCarDto, userId);
  }

  @Get()
  findAll(@Query() filters: CarFilter): Promise<Car[]> {
    return this.carsService.findAll(filters);
  }

  @Get("status/:status")
  findByStatus(@Param("status") status: CarStatus): Promise<Car[]> {
    return this.carsService.findByStatus(status);
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<Car> {
    return this.carsService.findOne(id);
  }

  // @Patch(":id")
  // update(
  //   @Param("id", ParseIntPipe) id: number,
  //   @Body() updateCarDto: UpdateCarDto,
  // ): Promise<Car> {
  //   return this.carsService.update(id, updateCarDto);
  // }

  @Patch(":id")
  @UseGuards(JwtAuthGuard)
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateCarDto: UpdateCarDto,
    @CurrentUser() userId: number, // ← добавь
  ) {
    return this.carsService.update(id, updateCarDto, userId);
  }

  @Delete(":id")
  @UseGuards(AuthGuard("jwt")) // ← добавьте, если ещё не стоит
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param("id", ParseIntPipe) id: number,
    @CurrentUser() userId: number, // ← получаем ID пользователя
  ): Promise<void> {
    return this.carsService.remove(id, userId); // ← передаём userId
  }
}
