import { CreateRequestDto } from "./dto/create-request.dto";
import { UpdateRequestStatusDto } from "./dto/update-request-status.dto";
import { RequestsService } from "./requests.service";
export declare class RequestsController {
    private readonly requestsService;
    constructor(requestsService: RequestsService);
    create(dto: CreateRequestDto): Promise<import("./request.entity").Request>;
    updateStatus(id: number, updateDto: UpdateRequestStatusDto, managerId: number): Promise<import("./request.entity").Request>;
    findAll(): Promise<import("./request.entity").Request[]>;
}
