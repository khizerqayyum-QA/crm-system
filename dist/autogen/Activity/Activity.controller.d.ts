import { CrudController, CrudRequest, CreateManyDto } from '@nestjsx/crud';
import { Activity } from './dtos/Activity.dto';
import { ActivityService } from './Activity.service';
export declare class ActivityController implements CrudController<Activity> {
    service: ActivityService;
    constructor(service: ActivityService);
    get base(): CrudController<Activity>;
    getMany(req: CrudRequest): Promise<import("@nestjsx/crud").GetManyDefaultResponse<Activity> | Activity[]>;
    get(req: CrudRequest): Promise<Activity>;
    create(req: CrudRequest, dto: Activity): Promise<Activity>;
    createMany(req: CrudRequest, dto: CreateManyDto<Activity>): Promise<Activity[]>;
    update(req: CrudRequest, dto: Activity): Promise<Activity>;
    replace(req: CrudRequest, dto: Activity): Promise<Activity>;
    delete(req: CrudRequest): Promise<void | Activity>;
}
