// No verificado por humano
import { EXAM_STEP_SESSIONS, ExamProgress, WEAK_LAPSES } from "../../../../shared/flashcard/examProgress.schema.js";
import { Rating } from "../../../../shared/flashcard/review.schema.js";

type ProgressState = Pick<ExamProgress, "introduced" | "step" | "timesSeen" | "lapses" | "weak">;

type ScheduledProgress = ProgressState & Pick<ExamProgress, "dueSession">;

const LAST_STEP = EXAM_STEP_SESSIONS.length - 1;

const capStep = (step: number): number => Math.min(step, LAST_STEP);

export const scheduleExamProgress = (
    progress: ProgressState,
    rating: Rating,
    sessionNumber: number,
    now: Date
): ScheduledProgress => {
    const base = { ...progress, introduced: progress.introduced ?? now, timesSeen: progress.timesSeen + 1 };
    const nextSession = sessionNumber + 1;

    if (rating === "again") {
        const lapses = progress.lapses + 1;
        return { ...base, step: 0, lapses, weak: progress.weak || lapses >= WEAK_LAPSES, dueSession: nextSession };
    }

    if (rating === "hard") {
        return { ...base, dueSession: nextSession };
    }

    const step = rating === "good" ? capStep(progress.step) : capStep(progress.step + 1);
    return { ...base, step: capStep(step + 1), dueSession: sessionNumber + EXAM_STEP_SESSIONS[step] };
};
