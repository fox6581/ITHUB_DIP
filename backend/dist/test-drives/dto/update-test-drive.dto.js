"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTestDriveDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_test_drive_dto_1 = require("./create-test-drive.dto");
class UpdateTestDriveDto extends (0, mapped_types_1.PartialType)(create_test_drive_dto_1.CreateTestDriveDto) {
}
exports.UpdateTestDriveDto = UpdateTestDriveDto;
//# sourceMappingURL=update-test-drive.dto.js.map