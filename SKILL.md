---
name: document-parser
description: High-fidelity document-to-markdown parsing for PDF, DOCX, XLSX, and CSV. Use when Gemini CLI needs to extract structured content, tables, and text from these file formats to create documentation, summaries, or data analysis.
---

# Document Parser

This skill provides a robust workflow and a helper script for converting common document formats (PDF, Word, Excel, CSV) into clean, structured Markdown.

## When to Use

Use this skill whenever a user provides a file in one of these formats and needs to:
- Convert it to Markdown for documentation.
- Extract tabular data from a spreadsheet or PDF.
- Summarize or analyze the text content of a Word document.

## Core Workflow

1.  **Identify Format**: Determine the file type (PDF, DOCX, XLSX, XLS, CSV).
2.  **Parse Content**: Use the bundled `scripts/parse_doc.cjs` to extract text and tables.
    - If you only need to *preview* the content, run the script without an output file.
    - If you need to *save* the result, provide an output filename (e.g., `report.md`).
3.  **Refine Formatting**: Follow the guidelines in [references/formatting_rules.md](references/formatting_rules.md) to ensure the Markdown is clean and high-fidelity.
4.  **Handle Multi-Sheet Excel**: For Excel files, the script will output each sheet as a separate section with a `## Sheet: [Name]` header.

## Usage Examples

### Convert a PDF to Markdown
`node <path-to-skill>/scripts/parse_doc.cjs research_paper.pdf paper.md`

### Extract a table from an Excel file
`node <path-to-skill>/scripts/parse_doc.cjs budget.xlsx` (Output will be shown in stdout)

### Batch convert multiple documents
Use `run_shell_command` with a loop to process multiple files in a directory.

## Troubleshooting

- **Large Files**: For documents over 10,000 characters, the script will truncate output to 5,000 characters when writing to stdout. Always specify an output file for large documents.
- **Dependency Issues**: The script requires `pdf-parse`, `mammoth`, `xlsx`, and `csv-parse`. These should be installed in the skill's `scripts/` directory via `npm install`.
- **Scanning/OCR**: This skill focuses on text-based documents. Scanned PDFs (images) will return limited results; recommend OCR tools for those cases.
