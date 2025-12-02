import { CrudController, CrudRequest, CreateManyDto } from '@nestjsx/crud';
import { Note } from './dtos/Note.dto';
import { NoteService } from './Note.service';
export declare class NoteController implements CrudController<Note> {
    service: NoteService;
    constructor(service: NoteService);
    get base(): CrudController<Note>;
    getMany(req: CrudRequest): Promise<import("@nestjsx/crud").GetManyDefaultResponse<Note> | Note[]>;
    get(req: CrudRequest): Promise<Note>;
    create(req: CrudRequest, dto: Note): Promise<Note>;
    createMany(req: CrudRequest, dto: CreateManyDto<Note>): Promise<Note[]>;
    update(req: CrudRequest, dto: Note): Promise<Note>;
    replace(req: CrudRequest, dto: Note): Promise<Note>;
    delete(req: CrudRequest): Promise<void | Note>;
}
