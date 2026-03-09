import { TestDrivesService } from "./test-drives.service";
import { CreateTestDriveDto } from "./dto/create-test-drive.dto";
import { UpdateTestDriveDto } from "./dto/update-test-drive.dto";
import { TestDrive, TestDriveResult } from "./test-drive.entity";
export declare class TestDrivesController {
    private readonly testDrivesService;
    constructor(testDrivesService: TestDrivesService);
    create(createDto: CreateTestDriveDto): Promise<TestDrive>;
    findAll(): Promise<TestDrive[]>;
    findOne(id: number): Promise<TestDrive>;
    update(id: number, updateDto: UpdateTestDriveDto): Promise<TestDrive>;
    remove(id: number): Promise<void>;
    findByResult(result: TestDriveResult): Promise<TestDrive[]>;
    findByCarId(carId: number): Promise<TestDrive[]>;
    findUpcoming(): Promise<TestDrive[]>;
}
