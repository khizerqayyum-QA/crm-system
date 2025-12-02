"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealModule = void 0;
const common_1 = require("@nestjs/common");
const Deal_entity_1 = require("./Deal.entity");
const typeorm_1 = require("@nestjs/typeorm");
const Deal_service_1 = require("./Deal.service");
const Deal_controller_1 = require("./Deal.controller");
let DealModule = class DealModule {
};
exports.DealModule = DealModule;
exports.DealModule = DealModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([Deal_entity_1.Deal])],
        providers: [Deal_service_1.DealService],
        exports: [Deal_service_1.DealService],
        controllers: [Deal_controller_1.DealController],
    })
], DealModule);
//# sourceMappingURL=Deal.module.js.map