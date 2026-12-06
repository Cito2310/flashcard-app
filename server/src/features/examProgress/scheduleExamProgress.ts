// No verificado por humano
import { EXAM_STEP_DAYS, ExamProgress, WEAK_LAPSES } from "../../../../shared/flashcard/examProgress.schema.js";
import { Rating } from "../../../../shared/flashcard/review.schema.js";
import { addDays } from "../../../../shared/common/date.js";

type ProgressState = Pick<ExamProgress, "introduced" | "step" | "timesSeen" | "lapses" | "weak">;

type ScheduledProgress = ProgressState & Pick<ExamProgress, "dueDate">;

const LAST_STEP = EXAM_STEP_DAYS.length - 1;

const capStep = (step: number): number => Math.min(step, LAST_STEP);

const getDueDate = (now: Date, days: number, examDate: Date): Date => {
    const dueDate = addDays(now, days);
    return dueDate > examDate ? examDate : dueDate;
};

export const scheduleExamProgress = (
    progress: ProgressState,
    rating: Rating,
    examDate: Date,
    now: Date
): ScheduledProgress => {
    const base = { ...progress, introduced: progress.introduced ?? now, timesSeen: progress.timesSeen + 1 };

    if (rating === "again") {
        const lapses = progress.lapses + 1;
        return { ...base, step: 0, lapses, weak: progress.weak || lapses >= WEAK_LAPSES, dueDate: now };
    }

    if (rating === "hard") {
        return { ...base, dueDate: now };
    }

    if (rating === "good") {
        const step = capStep(progress.step);
        return { ...base, step: capStep(step + 1), dueDate: getDueDate(now, EXAM_STEP_DAYS[step], examDate) };
    }

    const step = capStep(progress.step + 1);
    return { ...base, step: capStep(step + 1), dueDate: getDueDate(now, EXAM_STEP_DAYS[step], examDate) };
};
