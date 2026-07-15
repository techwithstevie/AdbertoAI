import { useState, useRef } from "react";
import { streamGenerateAd, AdRequest } from "../services/api";

export function useStreamingAd() {
    const [text, setText] = useState("");
    const [streaming, setStreaming] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const bufferRef = useRef("");

    const run = async (payload: AdRequest) => {
        setText("");
        bufferRef.current = "";
        setStreaming(true);
        setError(null);
        try {
            await streamGenerateAd(
                payload,
                (token) => {
                    bufferRef.current += token;
                    setText(bufferRef.current);
                },
                () => setStreaming(false)
            );
        } catch (e: any) {
            setError(e?.message ?? "Stream failed");
            setStreaming(false);
        }
    };

    return { text, streaming, error, run };
}