"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const Contact_dto_1 = require("./dtos/Contact.dto");
const Contact_controller_1 = require("./Contact.controller");
const Contact_service_1 = require("./Contact.service");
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
describe('ContactController', () => {
    let controller;
    let spyService;
    beforeEach(async () => {
        const ApiServiceProvider = {
            provide: Contact_service_1.ContactService,
            useFactory: () => ({
                createOne: jest.fn(() => []),
                getOne: jest.fn(() => { }),
            }),
        };
        const module = await testing_1.Test.createTestingModule({
            controllers: [Contact_controller_1.ContactController],
            providers: [Contact_service_1.ContactService, ApiServiceProvider],
        }).compile();
        controller = module.get(Contact_controller_1.ContactController);
        spyService = module.get(Contact_service_1.ContactService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    it('should call ContactController get method', () => {
        const req = Object.assign({}, baseRequest);
        expect(controller.get(req)).not.toEqual(null);
        expect(spyService.getOne).toHaveBeenCalled();
    });
    it('should call ContactController create method', () => {
        const req = Object.assign({}, baseRequest);
        const dto = new Contact_dto_1.Contact();
        controller.create(req, dto);
        expect(controller.create(req, dto)).not.toEqual(null);
        expect(spyService.createOne).toHaveBeenCalled();
    });
});
//# sourceMappingURL=Contact.controller.spec.js.map