import { AIProvider } from "../providers/provider.interface";
import { ValidationResult } from "../types/validation-result";

export async function validateWithAI(
  provider: AIProvider,
  text: string,
  schema: any
): Promise<ValidationResult> {
  return provider.validate(text, schema);
}
