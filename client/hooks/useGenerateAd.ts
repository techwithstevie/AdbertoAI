import { useState } from "react";
import { generateAd, AdRequest, AdResponse } from "../services/api";

export function useGenerateAd() {
    const [data, setData] = useState<AdResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const run = async (payload: AdRequest) => {
        setLoading(true);
        setError(null);
        try {
            const result = await generateAd(payload);
            setData(result);
        } catch (e: any) {
            setError(e?.message ?? "Failed to generate ad");
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, run };
}