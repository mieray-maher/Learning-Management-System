var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from "@nestjs/common";
let CoursesService = class CoursesService {
    courses = [];
    createNewCourse(body) {
        this.courses.push(body);
    }
    getCourseById(id) {
        const course = this.courses.find(c => c.id === id);
        if (!course) {
            throw new NotFoundException;
        }
        return course;
    }
    updateCourse(id, body) {
        const course = this.courses.find(c => c.id === id);
        if (!course) {
            throw new NotFoundException;
        }
        Object.assign(course, body);
        return { message: "updated sucessfu;y" };
    }
    getCourseByTitle(search) {
        const term = search.trim().toLowerCase();
        const course = this.courses.filter(c => c.title.toLowerCase().includes(term));
        if (!course) {
            throw new NotFoundException;
        }
        return course;
    }
};
CoursesService = __decorate([
    Injectable()
], CoursesService);
export { CoursesService };
//# sourceMappingURL=courses.service.js.map