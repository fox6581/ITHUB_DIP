import { IsString, IsInt, Length } from "class-validator";

export class CreateCarSpecDto {
  @IsInt()
  carId: number;

  @IsString()
  @Length(1, 100)
  specName: string;

  @IsString()
  specValue: string;
}
