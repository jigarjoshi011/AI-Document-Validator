export interface ValidationIssue {
  field: string;
  issue: string;
  suggestion?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationIssue[];
  warnings?: ValidationIssue[];
  aiInsights?: any;
  rawText?: string;
}
