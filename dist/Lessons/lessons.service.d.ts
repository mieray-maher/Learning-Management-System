import { CreateLessonDto } from "./dtos/Create-Lesson-Dto.js";
export declare class LessonsService {
    private lessons;
    addLesson(courseId: number, body: CreateLessonDto): {
        message: string;
    };
    getAllLessons(courseId: number): CreateLessonDto[];
    deleteLesson(id: number): {
        message: string;
    };
}
