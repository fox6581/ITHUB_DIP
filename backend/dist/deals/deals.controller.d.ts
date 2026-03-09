import { DealsService } from "./deals.service";
import { CreateDealDto } from "./dto/create-deal.dto";
import { UpdateDealDto } from "./dto/update-deal.dto";
import { Deal, DealStatus } from "./deal.entity";
export declare class DealsController {
    private readonly dealsService;
    constructor(dealsService: DealsService);
    create(createDto: CreateDealDto, userId: number): Promise<Deal>;
    update(id: number, updateDto: UpdateDealDto, userId: number): Promise<Deal>;
    remove(id: number, userId: number): Promise<void>;
    findAll(): Promise<Deal[]>;
    findOne(id: number): Promise<Deal>;
    findByStatus(status: DealStatus): Promise<Deal[]>;
    findByCarId(carId: number): Promise<Deal[]>;
}
