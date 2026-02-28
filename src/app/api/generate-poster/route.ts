import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();

        const apiKey = process.env.HF_TOKEN || process.env.HUGGINGFACE_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { success: false, error: "Missing HF_TOKEN. Add it to .env.local." },
                { status: 500 }
            );
        }

        const data = {
            model: "black-forest-labs/FLUX.1-schnell",
            prompt: prompt,
            response_format: "b64_json",
        };

        const response = await fetch(
            "https://router.huggingface.co/nscale/v1/images/generations",
            {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    "Content-Type": "application/json",
                },
                method: "POST",
                body: JSON.stringify(data),
            }
        );

        if (!response.ok) {
            const err = await response.text();
            return NextResponse.json({ success: false, error: "Hugging Face API failed: " + err }, { status: response.status });
        }

        // Check if the response is JSON containing the base64 string
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            const jsonResp = await response.json();
            // Look for the b64_json property in the typical OpenAI-compatible structure
            const b64 = jsonResp.data?.[0]?.b64_json || jsonResp.b64_json;
            if (b64) {
                return NextResponse.json({ success: true, imageUrl: `data:image/jpeg;base64,${b64}` });
            }
        }

        // Fallback: If it returned a raw image blob despite the response_format
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Image = `data:image/jpeg;base64,${buffer.toString("base64")}`;

        return NextResponse.json({ success: true, imageUrl: base64Image });
    } catch (error: any) {
        console.error("Poster generation failed:", error);
        return NextResponse.json({ success: false, error: error.message || "Failed to generate poster" }, { status: 500 });
    }
}
