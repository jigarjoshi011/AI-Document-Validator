import { ValidationResult } from "../types/validation-result";

export interface AIProvider {
  validate(content: string, schema: any): Promise<ValidationResult>;
}
