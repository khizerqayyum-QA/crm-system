import { CrudController, CrudRequest, CreateManyDto } from '@nestjsx/crud';
import { Deal } from './dtos/Deal.dto';
import { DealService } from './Deal.service';
export declare class DealController implements CrudController<Deal> {
    service: DealService;
    constructor(service: DealService);
    get base(): CrudController<Deal>;
    getMany(req: CrudRequest): Promise<import("@nestjsx/crud").GetManyDefaultResponse<Deal> | Deal[]>;
    get(req: CrudRequest): Promise<Deal>;
    create(req: CrudRequest, dto: Deal): Promise<Deal>;
    createMany(req: CrudRequest, dto: CreateManyDto<Deal>): Promise<Deal[]>;
    update(req: CrudRequest, dto: Deal): Promise<Deal>;
    replace(req: CrudRequest, dto: Deal): Promise<Deal>;
    delete(req: CrudRequest): Promise<void | Deal>;
}
