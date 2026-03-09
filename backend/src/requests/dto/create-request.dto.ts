import { IsInt, IsOptional, IsString } from "class-validator";

// create-request.dto.ts
export class CreateRequestDto {
  @IsInt()
  carId: number;

  @IsString()
  name: string;

  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsOptional()
  @IsString()
  statusComment?: string;
}
