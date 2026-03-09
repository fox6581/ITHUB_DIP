import { TestDriveResult } from "../test-drive.entity";
export declare class CreateTestDriveDto {
    carId: number;
    userId: number;
    managerId: number;
    date: Date;
    result?: TestDriveResult;
    comment?: string;
}
