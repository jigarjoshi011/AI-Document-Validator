# AI Document Validator

An AI-powered document validation library for PDFs, text files, invoices, legal docs, HR docs, and more.

## ✨ Features
- PDF/Text extraction
- JSON Schema validation
- AI-powered semantic validation
- Provider-agnostic (OpenAI, Gemini, Ollama)
- Lightweight (Node.js + TypeScript)

## 🚀 Installation

```sh
npm install ai-document-validator

import { DocumentValidator, OpenAIProvider } from "ai-document-validator";

const validator = new DocumentValidator(
  new OpenAIProvider(process.env.OPENAI_API_KEY!)
);

const result = await validator.validate({
  filePath: "./invoice.pdf",
  schema: {
    type: "object",
    properties: {
      invoiceNumber: { type: "string" },
      date: { type: "string", format: "date" }
    },
    required: ["invoiceNumber", "date"]
  }
});

console.log(result);
