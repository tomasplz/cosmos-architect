export interface CompleteLessonCommand {
  userId: string;
  lessonId: string;
  quizScore?: number;
}

export interface CompleteLessonResult {
  progressId: string;
  lessonId: string;
  completed: boolean;
  newAchievements: string[];
}

export interface CompleteLessonPort {
  execute(command: CompleteLessonCommand): Promise<CompleteLessonResult>;
}
