var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from "@nestjs/common";
let LessonsService = class LessonsService {
    lessons = [];
    addLesson(courseId, body) {
        this.lessons.push({
            ...body,
            id: this.lessons.length + 1,
            courseId
        });
        return { message: "lesson added successfully" };
    }
    getAllLessons(courseId) {
        const lessons = this.lessons.filter(l => l.courseId === courseId);
        if (!lessons) {
            throw new NotFoundException;
        }
        return lessons;
    }
    deleteLesson(id) {
        const lesson = this.lessons.find(l => l.id === id);
        if (!lesson) {
            throw new NotFoundException;
        }
        this.lessons = this.lessons.filter(l => l.id !== id);
        return { message: "deleted successfully" };
    }
};
LessonsService = __decorate([
    Injectable()
], LessonsService);
export { LessonsService };
//# sourceMappingURL=lessons.service.js.map