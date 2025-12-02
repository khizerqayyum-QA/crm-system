"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const Note_dto_1 = require("./dtos/Note.dto");
const Note_controller_1 = require("./Note.controller");
const Note_service_1 = require("./Note.service");
const baseRequest = {
    parsed: {
        fields: [],
        paramsFilter: [],
        search: {},
        filter: [],
        or: [],
        join: [],
        sort: [],
        authPersist: undefined,
        limit: 10,
        offset: 0,
        page: 1,
        cache: undefined,
    },
    options: {},
};
describe('NoteController', () => {
    let controller;
    let spyService;
    beforeEach(async () => {
        const ApiServiceProvider = {
            provide: Note_service_1.NoteService,
            useFactory: () => ({
                createOne: jest.fn(() => []),
                getOne: jest.fn(() => { }),
            }),
        };
        const module = await testing_1.Test.createTestingModule({
            controllers: [Note_controller_1.NoteController],
            providers: [Note_service_1.NoteService, ApiServiceProvider],
        }).compile();
        controller = module.get(Note_controller_1.NoteController);
        spyService = module.get(Note_service_1.NoteService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    it('should call NoteController get method', () => {
        const req = Object.assign({}, baseRequest);
        expect(controller.get(req)).not.toEqual(null);
        expect(spyService.getOne).toHaveBeenCalled();
    });
    it('should call NoteController create method', () => {
        const req = Object.assign({}, baseRequest);
        const dto = new Note_dto_1.Note();
        controller.create(req, dto);
        expect(controller.create(req, dto)).not.toEqual(null);
        expect(spyService.createOne).toHaveBeenCalled();
    });
});
//# sourceMappingURL=Note.controller.spec.js.map