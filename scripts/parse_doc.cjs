#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const XLSX = require('xlsx');
const { parse } = require('csv-parse/sync');

/**
 * document-parser/scripts/parse_doc.cjs
 * 
 * Converts PDF, DOCX, XLSX, and CSV files into clean, structured Markdown.
 * 
 * Usage: node parse_doc.cjs <input-file> [output-file]
 */

async function parsePDF(filePath) {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
}

async function parseDOCX(filePath) {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
}

function parseXLSX(filePath) {
    const workbook = XLSX.readFile(filePath);
    let markdown = '';
    workbook.SheetNames.forEach(sheetName => {
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        if (json.length > 0) {
            markdown += `## Sheet: ${sheetName}\n\n`;
            markdown += jsonToMarkdownTable(json);
            markdown += '\n\n';
        }
    });
    return markdown;
}

function parseCSV(filePath) {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const records = parse(fileContent, { columns: false, skip_empty_lines: true });
    return jsonToMarkdownTable(records);
}

function jsonToMarkdownTable(data) {
    if (data.length === 0) return '';
    const headers = data[0];
    const rows = data.slice(1);
    
    let table = '| ' + headers.join(' | ') + ' |\n';
    table += '| ' + headers.map(() => '---').join(' | ') + ' |\n';
    rows.forEach(row => {
        table += '| ' + row.join(' | ') + ' |\n';
    });
    return table;
}

async function main() {
    const args = process.argv.slice(2);
    if (args.length < 1) {
        process.stdout.write("Usage: node parse_doc.cjs <input-file> [output-file]\n");
        process.exit(1);
    }

    const inputPath = path.resolve(args[0]);
    const ext = path.extname(inputPath).toLowerCase();
    
    try {
        if (!fs.existsSync(inputPath)) {
            throw new Error(`File not found: ${inputPath}`);
        }

        let content = '';
        switch (ext) {
            case '.pdf':
                content = await parsePDF(inputPath);
                break;
            case '.docx':
                content = await parseDOCX(inputPath);
                break;
            case '.xlsx':
            case '.xls':
                content = parseXLSX(inputPath);
                break;
            case '.csv':
                content = parseCSV(inputPath);
                break;
            default:
                throw new Error(`Unsupported file extension: ${ext}`);
        }

        if (args[1]) {
            const outputPath = path.resolve(args[1]);
            fs.writeFileSync(outputPath, content);
            process.stdout.write(`Success: Processed ${path.basename(inputPath)} to ${path.basename(outputPath)}\n`);
        } else {
            // If no output file, write to stdout but truncate for safety
            const truncated = content.length > 5000 ? content.substring(0, 5000) + "\n\n[Output truncated due to length...]" : content;
            process.stdout.write(truncated + "\n");
        }
    } catch (err) {
        process.stderr.write(`Failure: ${err.message}\n`);
        process.exit(1);
    }
}

main();
