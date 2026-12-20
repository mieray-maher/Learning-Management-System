import { CreateCourseDto } from "./dtos/Create-Course-Dto.js";
import { updateCourseDto } from "./dtos/Update-Course-Dto.js";
export declare class CoursesService {
    private courses;
    createNewCourse(body: CreateCourseDto): void;
    getCourseById(id: number): CreateCourseDto;
    updateCourse(id: number, body: updateCourseDto): {
        message: string;
    };
    getCourseByTitle(search: string): CreateCourseDto[];
}
