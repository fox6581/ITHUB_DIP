import { IsInt, IsDate, IsEnum, IsOptional, IsString } from "class-validator";
import { Type } from "class-transformer";
import { TestDriveResult } from "../test-drive.entity";

export class CreateTestDriveDto {
  @IsInt()
  carId: number;

  @IsInt()
  userId: number;

  @IsInt()
  managerId: number;

  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsEnum(TestDriveResult)
  @IsOptional()
  result?: TestDriveResult = TestDriveResult.SCHEDULED;

  @IsString()
  @IsOptional()
  comment?: string;
}
