import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { CreateRequestDto } from "./dto/create-request.dto";
import { UpdateRequestStatusDto } from "./dto/update-request-status.dto"; // ← ИМПОРТ
import { RequestsService } from "./requests.service";
import { JwtAuthGuard } from "src/auth/jwt.guard";
import { CurrentUser } from "src/common/decorators/current-user.decorator";
// import { User } from "../users/users.entity";

@Controller("requests")
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Post()
  create(@Body() dto: CreateRequestDto) {
    return this.requestsService.create(dto);
  }

  @Patch(":id/status")
  @UseGuards(JwtAuthGuard)
  updateStatus(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateDto: UpdateRequestStatusDto,
    @CurrentUser() managerId: number, // ← принимаем ID напрямую
  ) {
    return this.requestsService.updateStatus(id, updateDto, managerId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.requestsService.findAll();
  }
}
