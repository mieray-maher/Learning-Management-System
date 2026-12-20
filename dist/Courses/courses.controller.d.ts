import { CreateCourseDto } from "./dtos/Create-Course-Dto.js";
import { updateCourseDto } from "./dtos/Update-Course-Dto.js";
import { CoursesService } from "./courses.service.js";
export declare class CoursesController {
    private readonly courseservice;
    constructor(courseservice: CoursesService);
    createCourse(body: CreateCourseDto): {
        message: string;
    };
    getCourse(id: number): CreateCourseDto;
    updateCourse(id: number, body: updateCourseDto): {
        message: string;
    };
    getCourseByTitle(search: string): CreateCourseDto[];
}
