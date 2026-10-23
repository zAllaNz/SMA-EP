const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const puppeteer = require('puppeteer');

const INPUT_CSV = path.join(__dirname, 'prompts.csv');
const OUTPUT_CSV = path.join(__dirname, 'resultados_testes.csv');

async function runTests() {
    const fileContent = fs.readFileSync(INPUT_CSV, 'utf-8');
    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true
    });
    console.log(fileContent);
}

runTests();