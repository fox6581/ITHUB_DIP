import { IsEnum, IsOptional, IsString, Length } from "class-validator";
import { RequestStatus } from "../request.entity";

/**
 * DTO для обновления статуса заявки
 *
 * Используется при PATCH /requests/:id/status
 */
export class UpdateRequestStatusDto {
  /**
   * Новый статус заявки
   * Должен быть одним из допустимых значений RequestStatus
   */
  @IsEnum(RequestStatus, {
    message: "Недопустимый статус заявки",
  })
  status: RequestStatus;

  /**
   * Комментарий менеджера (опционально)
   * Например: "Клиент не отвечает", "Сделка согласована"
   */
  @IsOptional()
  @IsString()
  @Length(0, 500, {
    message: "Комментарий не должен превышать 500 символов",
  })
  statusComment?: string;
}
