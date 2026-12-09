import { useState } from "react";

type ActionResult = {
    meta: { requestStatus: "fulfilled" | "rejected" };
    payload?: unknown;
};

export const useAsyncAction = (action: () => Promise<ActionResult>, onSuccess: () => void) => {
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const run = async () => {
        setError(null);
        setIsPending(true);
        const result = await action();
        setIsPending(false);

        if (result.meta.requestStatus === "fulfilled") onSuccess();
        else setError(typeof result.payload === "string" ? result.payload : "Unexpected error");
    };

    return { isPending, error, run };
};
