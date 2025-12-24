import { extractText } from "./parser/parser-factory";
import { AIProvider } from "./providers/provider.interface";
import { validateWithAI } from "./validator/ai-validator";
import { mergeResults } from "./validator/merge-results";
import { validateSchema } from "./validator/schema-validator";
export * from "./providers/provider.interface";

export class DocumentValidator {
  constructor(private provider: AIProvider) {}

  async validate({ filePath, schema }: { filePath: string; schema: any }) {
    const text = await extractText(filePath);

    const schemaResult = validateSchema(text, schema);
    const aiResult = await validateWithAI(this.provider, text, schema);

    return mergeResults(schemaResult, aiResult);
  }
}

