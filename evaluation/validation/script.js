const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const puppeteer = require('puppeteer');

const FRONTEND_URL = 'http://localhost:3000';
const INPUT_CSV = path.join(__dirname, 'prompts.csv');
const OUTPUT_CSV = path.join(__dirname, 'resultados.csv');

const PROMPT_COLUMN = 'text';

const TIMEOUT = 300000;

async function runTests() {

    const fileContent = fs.readFileSync(INPUT_CSV, 'utf-8');
    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        bom: true
    });

    if (records.length === 0) {
        console.log('O CSV está vazio.');
        return;
    }

    if (!(PROMPT_COLUMN in records[0])) {
        throw new Error(
            `Coluna "${PROMPT_COLUMN}" não encontrada no CSV.`
        );
    }

    if (!fs.existsSync(OUTPUT_CSV)) {
        fs.writeFileSync(
            OUTPUT_CSV,
            'id,prompt_text,resposta,status\n',
            'utf-8'
        );
    }

    console.log(`Total de prompts: ${records.length}`);
    console.log('Iniciando testes...');

    const browser = await puppeteer.launch({
        headless: true
    });

    const page = await browser.newPage();

    let sucessos = 0;
    let erros = 0;

    try {

        for (let i = 0; i < records.length; i++) {

            const row = records[i];

            const promptId = row.id || i + 1;
            const promptText = row[PROMPT_COLUMN];

            console.log('\n========================================');
            console.log(`Progresso: ${i + 1}/${records.length}`);
            console.log(`Prompt ID: ${promptId}`);
            console.log(`Prompt: ${promptText}`);

            try {

                if (!promptText || !promptText.trim()) {
                    throw new Error('Prompt vazio.');
                }

                await page.goto(FRONTEND_URL, {
                    waitUntil: 'networkidle2'
                });

                await page.waitForSelector('#prompt-input', {
                    timeout: 10000
                });

                await page.click('#prompt-input', {
                    clickCount: 3
                });

                await page.keyboard.press('Backspace');
                await page.type('#prompt-input', promptText);
                await page.click('#submit-btn');

                console.log('Aguardando resposta...');

                await page.waitForFunction(
                    () => {
                        const el = document.querySelector(
                            '#result-output'
                        );

                        if (!el) return false;

                        const text = el.innerText.trim();

                        return (
                            text !== '' &&
                            !text.includes('Processando...')
                        );
                    },
                    {
                        timeout: TIMEOUT,
                        polling: 1000
                    }
                );

                const resposta = await page.$eval(
                    '#result-output',
                    el => el.innerText.trim()
                );

                salvarResultado(
                    promptId,
                    promptText,
                    resposta,
                    'sucesso'
                );

                sucessos++;

                console.log('Resposta recebida:');
                console.log(resposta);
                console.log('Resultado salvo com sucesso!');

            } catch (error) {

                erros++;

                console.error(
                    `Erro no prompt ${promptId}:`,
                    error.message
                );

                salvarResultado(
                    promptId,
                    promptText,
                    error.message,
                    'erro'
                );
            }
        }

    } finally {
        await browser.close();
    }

    console.log('\n========================================');
    console.log('Execução finalizada!');
    console.log(`Total de prompts: ${records.length}`);
    console.log(`Sucessos: ${sucessos}`);
    console.log(`Erros: ${erros}`);
    console.log(`Resultados salvos em: ${OUTPUT_CSV}`);
}

function formatarCSV(valor) {
    return `"${String(valor ?? '').replace(/"/g, '""')}"`;
}

function salvarResultado(id, prompt, resposta, status) {

    const csvLine = [
        formatarCSV(id),
        formatarCSV(prompt),
        formatarCSV(resposta),
        formatarCSV(status)
    ].join(',') + '\n';

    fs.appendFileSync(OUTPUT_CSV, csvLine, 'utf-8');
}

runTests().catch(error => {
    console.error('Erro geral:', error.message);
    process.exitCode = 1;
});