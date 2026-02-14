import { NextRequest, NextResponse } from 'next/server';
import { GeminiService } from '@/sim/llm/gemini';

export async function POST(req: NextRequest) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return NextResponse.json({ error: "Missing API Key" }, { status: 500 });
    }

    try {
        const { history, scenario, role } = await req.json();

        if (!role) return NextResponse.json({ error: "Missing role" }, { status: 400 });

        const service = new GeminiService(apiKey);
        const options = await service.generateOptions(history, scenario || 'taxi', role);

        return NextResponse.json({ options });
    } catch (e: unknown) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : "Internal Server Error";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
