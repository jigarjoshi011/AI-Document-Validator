import { ValidationResult } from "../types/validation-result";

export function mergeResults(
  schemaResult: ValidationResult,
  aiResult: ValidationResult
): ValidationResult {
  return {
    isValid: schemaResult.isValid && aiResult.isValid,
    errors: [...schemaResult.errors, ...(aiResult.errors || [])],
    warnings: aiResult.warnings || [],
    aiInsights: aiResult.aiInsights,
  };
}
