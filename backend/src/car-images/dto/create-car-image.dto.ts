import { IsInt, IsBoolean, IsOptional, IsString } from "class-validator";
import { Type } from "class-transformer";

export class CreateCarImageDto {
  @Type(() => Number)
  @IsInt()
  carId: number;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @Type(() => Boolean)
  @IsBoolean()
  isMain: boolean;
}
