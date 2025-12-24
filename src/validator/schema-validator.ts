import Ajv from "ajv";
import addFormats from "ajv-formats";
import { ValidationResult } from "../types/validation-result";

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

export function validateSchema(data: any, schema: any): ValidationResult {
  const validate = ajv.compile(schema);

  const valid = validate(data);
  const errors =
    validate.errors?.map((e) => ({
      field: e.instancePath || e.schemaPath,
      issue: e.message!,
    })) || [];

  return {
    isValid: errors.length === 0,
    errors,
  };
}
