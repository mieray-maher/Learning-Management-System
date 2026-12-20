var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";
import { LessonsService } from "./lessons.service.js";
let leassonsController = class leassonsController {
    lessonsservice;
    constructor(lessonsservice) {
        this.lessonsservice = lessonsservice;
    }
    lessons = [];
    addLesson(courseId, body) {
        return this.lessonsservice.addLesson(courseId, body);
    }
    getAllLessons(courseId) {
        return this.lessonsservice.getAllLessons(courseId);
    }
    deleteLesson(id) {
        return this.lessonsservice.deleteLesson(id);
    }
};
__decorate([
    Post("/courses/:courseId/lessons"),
    __param(0, Param("courseId", ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, CreateLessonDto]),
    __metadata("design:returntype", void 0)
], leassonsController.prototype, "addLesson", null);
__decorate([
    Get("/courses/:courseId/lessons"),
    __param(0, Param("courseId", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], leassonsController.prototype, "getAllLessons", null);
__decorate([
    Delete("/lessons/:id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], leassonsController.prototype, "deleteLesson", null);
leassonsController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [LessonsService])
], leassonsController);
export { leassonsController };
//# sourceMappingURL=lessons.controller.js.map