import { OpenAI } from "openai";
import { AIProvider } from "./provider.interface";
import { ValidationResult } from "../types/validation-result";


export class OpenAIProvider implements AIProvider {
  private client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey });
  }

  async validate(content: string, schema: any): Promise<ValidationResult> {
    const prompt = `
You are an AI document validator. Analyze the document text against the schema.

SCHEMA:
${JSON.stringify(schema, null, 2)}

DOCUMENT CONTENT:
${content}

Return JSON with:
- errors[]
- warnings[]
- suggestions
- isValid flag
`;

    const response = await this.client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content);
  }
}
