import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";
import { LessonsService } from "./lessons.service.js";
export declare class leassonsController {
    private readonly lessonsservice;
    constructor(lessonsservice: LessonsService);
    private lessons;
    addLesson(courseId: number, body: CreateLessonDto): {
        message: string;
    };
    getAllLessons(courseId: number): CreateLessonDto[];
    deleteLesson(id: number): {
        message: string;
    };
}
