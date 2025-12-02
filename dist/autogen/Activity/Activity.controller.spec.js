"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const Activity_dto_1 = require("./dtos/Activity.dto");
const Activity_controller_1 = require("./Activity.controller");
const Activity_service_1 = require("./Activity.service");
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
describe('ActivityController', () => {
    let controller;
    let spyService;
    beforeEach(async () => {
        const ApiServiceProvider = {
            provide: Activity_service_1.ActivityService,
            useFactory: () => ({
                createOne: jest.fn(() => []),
                getOne: jest.fn(() => { }),
            }),
        };
        const module = await testing_1.Test.createTestingModule({
            controllers: [Activity_controller_1.ActivityController],
            providers: [Activity_service_1.ActivityService, ApiServiceProvider],
        }).compile();
        controller = module.get(Activity_controller_1.ActivityController);
        spyService = module.get(Activity_service_1.ActivityService);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
    it('should call ActivityController get method', () => {
        const req = Object.assign({}, baseRequest);
        expect(controller.get(req)).not.toEqual(null);
        expect(spyService.getOne).toHaveBeenCalled();
    });
    it('should call ActivityController create method', () => {
        const req = Object.assign({}, baseRequest);
        const dto = new Activity_dto_1.Activity();
        controller.create(req, dto);
        expect(controller.create(req, dto)).not.toEqual(null);
        expect(spyService.createOne).toHaveBeenCalled();
    });
});
//# sourceMappingURL=Activity.controller.spec.js.map