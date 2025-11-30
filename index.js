import OpenAI from 'openai';

const openai = new OpenAI({
    baseURL: "http://localhost:1234/v1",
    apiKey: "local-api-key",
});

const response = await openai.chat.completions.create({
    model: "qwen/qwen3-vl-4b",
    messages: [
        { role: "system", content: "You are a helpful assistant that writes javascript code." },
        { role: "user", content: "write a function to add two numbers" }
    ],
});

console.log(response.choices[0].message.content);