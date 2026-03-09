"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCarSpecDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_car_spec_dto_1 = require("./create-car-spec.dto");
class UpdateCarSpecDto extends (0, mapped_types_1.PartialType)(create_car_spec_dto_1.CreateCarSpecDto) {
}
exports.UpdateCarSpecDto = UpdateCarSpecDto;
//# sourceMappingURL=update-car-spec.dto.js.map