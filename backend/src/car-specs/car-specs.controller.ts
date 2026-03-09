import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { CarSpecsService } from "./car-specs.service";
import { CreateCarSpecDto } from "./dto/create-car-spec.dto";
import { UpdateCarSpecDto } from "./dto/update-car-spec.dto";
import { CarSpec } from "./car-spec.entity";

@Controller("car-specs")
export class CarSpecsController {
  constructor(private readonly carSpecsService: CarSpecsService) {}

  @Post()
  create(@Body() createDto: CreateCarSpecDto): Promise<CarSpec> {
    return this.carSpecsService.create(createDto);
  }

  @Get()
  findAll(): Promise<CarSpec[]> {
    return this.carSpecsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<CarSpec> {
    return this.carSpecsService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdateCarSpecDto,
  ): Promise<CarSpec> {
    return this.carSpecsService.update(id, updateDto);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.carSpecsService.remove(id);
  }

  @Get("car/:carId")
  findByCarId(@Param("carId", ParseIntPipe) carId: number): Promise<CarSpec[]> {
    return this.carSpecsService.findByCarId(carId);
  }
}
