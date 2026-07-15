import axios from "axios";

// Replace with YOUR ngrok HTTPS URL (no trailing slash)
export const NGROK_BASE = "https://lino-huskier-superindignantly.ngrok-free.dev";

export const API_BASE_URL = `${NGROK_BASE}/api/v1`;

export interface AdRequest {
    product_name: string;
    target_audience: string;
    tone: string;
    channel: string;
    max_length: number;
}

export interface AdResponse {
    headline: string;
    body: string;
    disclaimer: string;
    sources: string[];
}

export interface DocumentRecord {
    filename: string;
    chunks_indexed: number;
    status: string;
}

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 60000,
    headers: {
        // Required for free ngrok when calling from mobile / non-browser clients
        "ngrok-skip-browser-warning": "true",
    },
});

export async function generateAd(payload: AdRequest): Promise<AdResponse> {
    const { data } = await api.post<AdResponse>("/ads/generate", payload);
    return data;
}

export async function streamGenerateAd(
    payload: AdRequest,
    onToken: (token: string) => void,
    onDone: () => void
) {
    const response = await fetch(`${API_BASE_URL}/ads/generate/stream`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error(`Stream failed: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    if (!reader) return;

    let buffer = "";
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const parsed = JSON.parse(line.replace("data: ", ""));
            if (parsed.token) onToken(parsed.token);
            if (parsed.done) onDone();
        }
    }
}

export async function uploadPdf(uri: string, name: string): Promise<DocumentRecord> {
    const formData = new FormData();
    formData.append("file", {
        uri,
        name,
        type: "application/pdf",
    } as any);

    const { data } = await api.post<DocumentRecord>("/documents/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
            "ngrok-skip-browser-warning": "true",
        },
    });
    return data;
}