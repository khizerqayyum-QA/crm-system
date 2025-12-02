import { CrudController, CrudRequest, CreateManyDto } from '@nestjsx/crud';
import { Contact } from './dtos/Contact.dto';
import { ContactService } from './Contact.service';
export declare class ContactController implements CrudController<Contact> {
    service: ContactService;
    constructor(service: ContactService);
    get base(): CrudController<Contact>;
    getMany(req: CrudRequest): Promise<import("@nestjsx/crud").GetManyDefaultResponse<Contact> | Contact[]>;
    get(req: CrudRequest): Promise<Contact>;
    create(req: CrudRequest, dto: Contact): Promise<Contact>;
    createMany(req: CrudRequest, dto: CreateManyDto<Contact>): Promise<Contact[]>;
    update(req: CrudRequest, dto: Contact): Promise<Contact>;
    replace(req: CrudRequest, dto: Contact): Promise<Contact>;
    delete(req: CrudRequest): Promise<void | Contact>;
}
