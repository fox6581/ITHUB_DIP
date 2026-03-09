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
import { TestDrivesService } from "./test-drives.service";
import { CreateTestDriveDto } from "./dto/create-test-drive.dto";
import { UpdateTestDriveDto } from "./dto/update-test-drive.dto";
import { TestDrive, TestDriveResult } from "./test-drive.entity";

@Controller("test-drives")
export class TestDrivesController {
  constructor(private readonly testDrivesService: TestDrivesService) {}

  @Post()
  create(@Body() createDto: CreateTestDriveDto): Promise<TestDrive> {
    return this.testDrivesService.create(createDto);
  }

  @Get()
  findAll(): Promise<TestDrive[]> {
    return this.testDrivesService.findAll();
  }

  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): Promise<TestDrive> {
    return this.testDrivesService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdateTestDriveDto,
  ): Promise<TestDrive> {
    return this.testDrivesService.update(id, updateDto);
  }

  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.testDrivesService.remove(id);
  }

  @Get("result/:result")
  findByResult(@Param("result") result: TestDriveResult): Promise<TestDrive[]> {
    return this.testDrivesService.findByResult(result);
  }

  @Get("car/:carId")
  findByCarId(
    @Param("carId", ParseIntPipe) carId: number,
  ): Promise<TestDrive[]> {
    return this.testDrivesService.findByCarId(carId);
  }

  @Get("upcoming")
  findUpcoming(): Promise<TestDrive[]> {
    return this.testDrivesService.findUpcoming();
  }
}
