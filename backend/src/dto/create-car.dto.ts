// src/dto/create-car.dto.ts
import {
  IsString,
  IsInt,
  IsNumber,
  IsEnum,
  IsOptional,
  Min,
  Max,
  IsPositive,
  MaxLength,
} from "class-validator";
import { CarStatus } from "../cars/cars.entity";

export class CreateCarDto {
  @IsString()
  @MaxLength(100)
  brand: string;

  @IsString()
  @MaxLength(100)
  model: string;

  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  year: number;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  mileage?: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  color?: string;

  @IsOptional()
  @IsEnum(CarStatus)
  status?: CarStatus;

  @IsOptional()
  @IsString()
  description?: string;
}
