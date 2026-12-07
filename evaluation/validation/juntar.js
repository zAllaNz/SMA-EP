const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');

// Arquivos
const INPUT_CSV = path.join(__dirname, 'csbench.csv');
const OUTPUT_CSV = path.join(__dirname, 'dataset_final.csv');

// Coluna que será copiada do CSV de entrada
const INPUT_COLUMN = 'Questão CSBENCH Gabarito';

// Nome da coluna no CSV de saída
const OUTPUT_COLUMN = 'gabarito';

function lerCSV(filePath) {
    return parse(fs.readFileSync(filePath, 'utf-8'), {
        columns: true,
        skip_empty_lines: true,
        bom: true
    });
}

function copiarColuna() {

    // Ler CSV de entrada
    const inputRecords = lerCSV(INPUT_CSV);

    if (inputRecords.length === 0) {
        throw new Error('O CSV de entrada está vazio.');
    }

    if (!(INPUT_COLUMN in inputRecords[0])) {
        throw new Error(
            `Coluna "${INPUT_COLUMN}" não encontrada.`
        );
    }

    let outputRecords = [];
    let headers = ['id'];

    // Ler CSV de saída, caso já exista
    if (fs.existsSync(OUTPUT_CSV)) {

        const content = fs.readFileSync(OUTPUT_CSV, 'utf-8');

        if (content.trim()) {

            const rows = parse(content, {
                columns: false,
                skip_empty_lines: true,
                bom: true
            });

            headers = rows[0];
            outputRecords = lerCSV(OUTPUT_CSV);
        }
    }

    // Adicionar coluna id caso não exista
    if (!headers.includes('id')) {

        headers.unshift('id');

        outputRecords.forEach((row, index) => {
            row.id = String(index + 1);
        });
    }

    // Adicionar nova coluna ao cabeçalho
    if (!headers.includes(OUTPUT_COLUMN)) {
        headers.push(OUTPUT_COLUMN);
    }

    // Mapear registros existentes pelo ID
    const outputMap = new Map(
        outputRecords.map(row => [String(row.id), row])
    );

    // Copiar valores da coluna selecionada
    inputRecords.forEach((row, index) => {

        const id = String(row.id || index + 1);
        const valor = row[INPUT_COLUMN];

        // Criar registro caso o ID ainda não exista
        if (!outputMap.has(id)) {

            const novoRegistro = { id };

            outputRecords.push(novoRegistro);
            outputMap.set(id, novoRegistro);
        }

        // Inserir valor na coluna de destino
        outputMap.get(id)[OUTPUT_COLUMN] = valor;
    });

    // Salvar CSV atualizado
    const output = stringify(outputRecords, {
        header: true,
        columns: headers
    });

    fs.writeFileSync(OUTPUT_CSV, output, 'utf-8');

    console.log('Coluna copiada com sucesso!');
    console.log(`Coluna de origem: ${INPUT_COLUMN}`);
    console.log(`Coluna de destino: ${OUTPUT_COLUMN}`);
    console.log(`Registros copiados: ${inputRecords.length}`);
    console.log(`Arquivo atualizado: ${OUTPUT_CSV}`);
}

try {
    copiarColuna();
} catch (error) {
    console.error('Erro:', error.message);
    process.exitCode = 1;
}