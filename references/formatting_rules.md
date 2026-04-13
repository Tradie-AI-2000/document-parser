# Document Parsing Formatting Rules

Follow these rules for structured and clean Markdown output when parsing documents.

## General Principles

1.  **Preserve Structure**: Use Markdown headers (`#`, `##`, etc.) to represent document headings.
2.  **Lists**: Use `-` for unordered lists and `1.` for ordered lists.
3.  **Tables**: All tabular data must be converted into standard GitHub-flavored Markdown tables.
4.  **Tables in Large Sheets**: For very large Excel sheets, include only relevant columns or summary data if the table is too wide to be readable.

## Format Specific Rules

### PDF
- PDF extraction is often raw text. The agent should attempt to re-establish structure (headings, lists) based on context.
- Remove redundant headers and footers (e.g., page numbers) when possible.

### DOCX
- Mammoth extracts raw text, but maintain paragraph spacing.
- Ensure that lists are properly formatted with indentation.

### XLSX / XLS
- Treat each sheet as a separate section.
- Use `## Sheet: [Sheet Name]` as the section header.
- Multi-line cell content should be flattened or simplified into a single line for Markdown table compatibility.

### CSV
- Ensure correct column alignment.
- Flatten or remove extra whitespace around cell values.

## Truncation Policy
- If the output is extremely long (e.g., > 10,000 words), the parsing script will truncate the output to 5,000 characters unless an output file is specified.
- For large documents, the agent should propose splitting the document or extracting specific sections.
