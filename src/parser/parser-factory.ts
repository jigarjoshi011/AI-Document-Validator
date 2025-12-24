import { parsePDF } from "./pdf-parser";
import { parseText } from "./text-parser";


export async function extractText(filePath: string): Promise<string> {
  const fs = await import("fs");
  const buffer = fs.readFileSync(filePath);

  if (filePath.endsWith(".pdf")) return parsePDF(buffer);
  if (filePath.endsWith(".txt")) return parseText(buffer);

  throw new Error("Unsupported file format. Add more parsers based on demand.");
}
