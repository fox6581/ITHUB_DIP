import { PartialType } from "@nestjs/mapped-types";
import { CreateCarSpecDto } from "./create-car-spec.dto";

export class UpdateCarSpecDto extends PartialType(CreateCarSpecDto) {}
