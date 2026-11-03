const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const puppeteer = require('puppeteer');

const FRONTEND_URL = 'http://localhost:3000';
const ITERATIONS = 1;
const INPUT_CSV = path.join(__dirname, 'prompts.csv');
const OUTPUT_CSV = path.join(__dirname, 'resultados_testes.csv');

async function runTests() {
    const fileContent = fs.readFileSync(INPUT_CSV, 'utf-8');
    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true
    });

    // Criar arquivo de saída se não existir.
    if (!fs.existsSync(OUTPUT_CSV)) {
        fs.writeFileSync(OUTPUT_CSV, 'id,iteracao,prompt_text,clareza,linguistica,tecnico,feedback\n', 'utf-8');
    }

    console.log('Iniciando testes...');
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    try {
        for (const row of records) {
            const promptId = row.id;
            const promptText = row.text;

            console.log(`\nTestando Prompt [ID ${promptId}]: "${promptText}" (${ITERATIONS} repetições)...`);

            for (let i = 1; i <= ITERATIONS; i++) {
                try {
                    await page.goto(FRONTEND_URL, { waitUntil: 'networkidle2' });

                    await page.waitForSelector('#prompt-input', { timeout: 5000 });
                    await page.click('#prompt-input', { clickCount: 3 });
                    await page.keyboard.press('Backspace');
                    await page.type('#prompt-input', promptText);
                    await page.click('#submit-btn');
                    await page.waitForFunction(
                        () => {
                            const el = document.querySelector('#result-output');
                            if (!el) return false;
                            const text = el.innerText.trim();
                            
                            return text !== '' && (!text.includes("Processando..."));
                        },
                        { timeout: 1800000, polling: 10000 }
                    );
                    const resultText = await page.$eval('#result-output', el => el.innerText);
                    const notas = extrairNotasDoTexto(resultText);

                    console.log(`Notas extraídas -> Clareza: ${notas.clareza}, Linguística: ${notas.linguistica}, Técnico: ${notas.tecnico}`);
                    let feedback = resultText.replace(/(\r\n|\n|\r)/gm, " "); // Remove quebras de linha para não quebrar o CSV

                    // Gravação incremental imediata no CSV de saída
                    const timestamp = new Date().toISOString();
                    const csvLine = `"${promptId}",${i},"${promptText.replace(/"/g, '""')}","${clareza}","${linguistica}","${tecnico}","${feedback.replace(/"/g, '""')}"\n`;
                    fs.appendFileSync(OUTPUT_CSV, csvLine, 'utf-8');

                    process.stdout.write(`.`); // Progresso visual por iteração
                } catch (iterError) {
                    console.error(`\n[Erro na iteração ${i} do prompt ${promptId}]:`, iterError.message);
                }
            }
        }

        console.log('\n\nTestes exaustivos concluídos com sucesso! Resultados salvos em resultados_testes.csv');
    } catch (error) {
        console.error('Erro geral na execução dos testes:', error);
    } finally {
        await browser.close();
    }
    console.log(fileContent);
}

function extrairNotasDoTexto(texto) {
    const regexClareza = /Clareza e Estrutura\s*\(1-5\)\s*:\s*(\d+)/i;
    const regexLinguistica = /Qualidade Linguística\s*\(1-5\)\s*:\s*(\d+)/i;
    const regexTecnico = /Contexto Técnico\s*\(1-5\)\s*:\s*(\d+)/i;

    const matchClareza = texto.match(regexClareza);
    const matchLinguistica = texto.match(regexLinguistica);
    const matchTecnico = texto.match(regexTecnico);

    return {
        clareza: matchClareza ? parseInt(matchClareza[1]) : null,
        linguistica: matchLinguistica ? parseInt(matchLinguistica[1]) : null,
        tecnico: matchTecnico ? parseInt(matchTecnico[1]) : null,
    };
}

runTests();