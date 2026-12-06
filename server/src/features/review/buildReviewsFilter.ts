// No verificado por humano
import { GetReviewsQuery } from "../../../../shared/flashcard/review.schema.js";

export const buildReviewsFilter = ({ from, to, ...ids }: GetReviewsQuery) => ({
    ...ids,
    ...((from || to) && {
        reviewedAt: {
            ...(from && { $gte: from }),
            ...(to && { $lte: to })
        }
    })
});
