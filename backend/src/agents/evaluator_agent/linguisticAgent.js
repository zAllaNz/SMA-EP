const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runLinguisticAgent(userPrompt) {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você receberá uma instruções inicial de um usuário. Sua tarefa é avaliar a instrução do usuário com base nos critérios fornecidos. Lembre-se de sempre consultar estas instruções.
                Critérios de Avaliação:

                - Qualidade Linguística (1-5): A escrita de uma intrução influencia diretamente a qualidade da resposta gerada. Gramática deficiente ou frases mal estruturadas podem prejudicar a capacidade do modelo de compreender a tarefa de forma eficaz. Este Critério avalia: 1 - Precisão Gramatical: A instrução deve seguir as regras gramaticais para evitar ambiguidades. 2 - Fluidez e Coerência Sintática: O prompt deve ser natural e fluido, utilizando uma linguagem alinhada às convenções padrão. Frases abruptas ou desconexas podem confundir o modelo. 3 - Vocabulário: A instrução inicial deve ser elaborada sem uso de gírias evitar as possibilidades de interpretações erradas pelo modelo.

                Etapas de avaliação: 1. Leia atentamente a instrução do usuário e identifique sua intenção principal. Tenha em mente os critérios de avaliação durante a análise. 
                2. Atribua uma nota à instrução do usuário, sendo 1 a mais baixa e 5 a mais alta, com base nos critérios de avaliação e na escala de pontuação.
                3. Para cada nota, inclua evidências linguísticas sobre a análise.

                Escala de Pontuações:

                1 - Ruim: A instrução apresenta erros gramaticais e problemas de construção das frases graves que comprometem significativamente sua compreensão. O vocabulário é inadequado ou dificulta a interpretação do texto.

                2 - Insuficiente: A instrução contém diversos erros gramaticais, frases mal construídas ou uso excessivo de expressões informais e termos imprecisos que prejudicam sua leitura e compreensão.

                3 - Regular: Há erros recorrentes de gramática, pontuação ou construção de frases, ou uso de linguagem informal. O sentido geral é preservado e compreensível, mas algum trecho exige releitura ou pode ser interpretado de mais de uma forma.

                4 - Adequado: A instrução apresenta uma boa qualidade gramatical, frases bem construídas e vocabulário adequado. Existem pequenos problemas linguísticos, mas eles não comprometem significativamente a leitura ou a compreensão.

                5 - Excelente: A instrução apresenta escrita correta, fluida e natural, com construções estruturais adequadas e vocabulário preciso. Não contém problemas linguísticos relevantes que prejudiquem a comunicação. Termos técnicos da computação, siglas de uso corrente (API, SQL, JSON) e identificadores de código não contam como abreviação nem como informalidade.


                Prompt inicial do usuário: "${userPrompt}"

                Retorne a avaliação neste formato estrito:
                - Qualidade Linguística: [Apenas o número]
                - Evidências: [Justificativa]`,
                stream: false
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        throw new Error('Erro no Agente Linguístico: ' + error.message);
    }
}

module.exports = { runLinguisticAgent };