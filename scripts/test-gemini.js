const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

async function run() {
    // 1. Read .env.local
    const envPath = path.resolve(__dirname, '../.env.local');
    if (!fs.existsSync(envPath)) {
        console.error("No .env.local found");
        return;
    }
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/GEMINI_API_KEY=(.*)/);
    const apiKey = match ? match[1].trim() : null;

    if (!apiKey) {
        console.error("Invalid API Key");
        return;
    }

    console.log("Testing with API Key ending in:", apiKey.slice(-4));

    const genAI = new GoogleGenerativeAI(apiKey);

    // Test: Generate Content with gemini-flash-latest
    console.log("\n--- JSON Generation Test (gemini-flash-latest) ---");
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-flash-latest",
            generationConfig: { responseMimeType: "application/json" }
        });

        const prompt = `
            You are a Darija tutor. 
            Generate 1 simple greeting option in strict JSON format:
            { "options": [{ "darija_text": "...", "clean_fr": "..." }] }
        `;

        const result = await model.generateContent(prompt);
        console.log("Response:", result.response.text());
    } catch (e) {
        console.error("Generation failed:", e.message);
    }
}

run();
