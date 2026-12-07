const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');

// Configurações
const INPUT_CSV = path.join(__dirname, 'CSBench_respostas.csv');
const OUTPUT_CSV = path.join(__dirname, 'dataset_embaralhado2.csv');
const MAPPING_CSV = path.join(__dirname, 'mapeamento_respostas2.csv');

// Semente para garantir a reprodutibilidade
const SEED = 18;

// Gerador pseudoaleatório com semente
function criarRandom(seed) {
    let estado = seed >>> 0;

    return function () {
        estado = (
            Math.imul(1664525, estado) + 1013904223
        ) >>> 0;

        return estado / 4294967296;
    };
}

const random = criarRandom(SEED);

// Algoritmo de embaralhamento Fisher-Yates
function embaralhar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function executar() {

    // Ler CSV de entrada
    const content = fs.readFileSync(INPUT_CSV, 'utf-8');

    const records = parse(content, {
        columns: false,
        skip_empty_lines: true,
        bom: true
    });

    if (records.length === 0) {
        throw new Error('O CSV está vazio.');
    }

    // Extrair cabeçalho
    const headers = records[0];

    if (headers.length !== 6) {
        throw new Error(
            'O CSV deve possuir exatamente 6 colunas.'
        );
    }

    // Identificar colunas originais das respostas
    const colunasRespostas = headers.slice(1, 5);

    // Cabeçalho do CSV de saída
    const resultados = [[
        'id',
        'resposta_A',
        'resposta_B',
        'resposta_C',
        'resposta_D',
        'gabarito'
    ]];

    // Cabeçalho do CSV de mapeamento
    const mapeamentos = [[
        'id',
        'resposta_A',
        'resposta_B',
        'resposta_C',
        'resposta_D'
    ]];

    // Percorrer todos os registros
    for (let i = 1; i < records.length; i++) {

        const row = records[i];

        const id = row[0];
        const respostas = row.slice(1, 5);
        const gabarito = row[5];

        // Embaralhar os índices das respostas
        const ordem = embaralhar([0, 1, 2, 3]);

        // Organizar respostas conforme a nova ordem
        const respostasEmbaralhadas = ordem.map(
            indice => respostas[indice]
        );

        // Salvar registro embaralhado
        resultados.push([
            id,
            ...respostasEmbaralhadas,
            gabarito
        ]);

        // Salvar identificação das colunas originais
        mapeamentos.push([
            id,
            ...ordem.map(indice => colunasRespostas[indice])
        ]);

        console.log(
            `ID ${id}: ${ordem.map(
                indice => colunasRespostas[indice]
            ).join(' | ')}`
        );
    }

    // Gerar CSV embaralhado
    fs.writeFileSync(
        OUTPUT_CSV,
        stringify(resultados),
        'utf-8'
    );

    // Gerar CSV de mapeamento
    fs.writeFileSync(
        MAPPING_CSV,
        stringify(mapeamentos),
        'utf-8'
    );

    console.log('\nEmbaralhamento concluído!');
    console.log(`Registros processados: ${records.length - 1}`);
    console.log(`Dataset gerado: ${OUTPUT_CSV}`);
    console.log(`Mapeamento gerado: ${MAPPING_CSV}`);
}

try {
    executar();
} catch (error) {
    console.error('Erro:', error.message);
    process.exitCode = 1;
}