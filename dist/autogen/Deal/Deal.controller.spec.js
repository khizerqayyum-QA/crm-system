"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const Deal_dto_1 = require("./dtos/Deal.dto");
const Deal_controller_1 = require("./Deal.controller");
const Deal_service_1 = require("./Deal.service");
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
describe('DealController', () => {
    let controller;
    let spyService;
    beforeEach(async () => {
        const ApiServiceProvider = {
            provide: Deal_service_1.DealService,
            useFactory: () => ({
                createOne: jest.fn(() => []),
                getOne: jest.fn(() => { }),
            }),
        };
        const module = await testing_1.Test.createTestingModule({
            controllers: [Deal_controller_1.DealController],
            providers: [Deal_service_1.DealService, ApiServiceProvider],
        }).compile();
        controller = module.get(Deal_controller_1.DealController);
        spyService = module.get(Deal_service_1.DealService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    it('should call DealController get method', () => {
        const req = Object.assign({}, baseRequest);
        expect(controller.get(req)).not.toEqual(null);
        expect(spyService.getOne).toHaveBeenCalled();
    });
    it('should call DealController create method', () => {
        const req = Object.assign({}, baseRequest);
        const dto = new Deal_dto_1.Deal();
        controller.create(req, dto);
        expect(controller.create(req, dto)).not.toEqual(null);
        expect(spyService.createOne).toHaveBeenCalled();
    });
});
//# sourceMappingURL=Deal.controller.spec.js.map