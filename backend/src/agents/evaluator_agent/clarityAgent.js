const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runClarityAgent(userPrompt) {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você receberá uma instruções inicial de um usuário. Sua tarefa é avaliar a instrução do usuário com base nos critérios fornecidos. Lembre-se de sempre consultar estas instruções.
                Critérios de Avaliação:
                - Clareza e Estrutura (1-5): Caso a instrução seja ambígua ou mal estruturada, o modelo poderá gerar resultados que desviam do objetivo da tarefa. Este Critério avalia: 1 - Comunicação clara de informações-chave. A instrução deve apresentar todas as informações necessárias de forma explícita e concisa. 2 - Coerência Lógica - Instrução bem estruturada organiza as informações de maneira lógica, garantindo que o fluxo de ideias seja claro e intuitivo. Quando múltiplas informações são fornecidas, elas devem ser ordenadas de modo a refletir as etapas de raciocínio que se espera que o modelo siga.

                Etapas de avaliação: 1. Leia atentamente a instrução do usuário e identifique sua intenção principal. Tenha em mente os critérios de avaliação durante a análise. 
                2. Atribua uma nota à instrução do usuário, sendo 1 a mais baixa e 5 a mais alta, com base nos critérios de avaliação e na escala de pontuação.
                3. Para cada nota, inclua evidências linguísticas sobre a análise.

                Escala de Pontuações:

                1 - Ruim: A instrução é completamente ambígua, desorganizada ou incompreensível. Não é possível identificar o que está sendo solicitado, devido à ausência ou à desorganização das informações essenciais.

                2 - Insuficiente: A instrução apresenta alguma indicação do que o usuário deseja, mas contém ambiguidades que podem ser confundidas com temas de outras áreas, informações desordenadas ou omissões que dificultam a compreensão da tarefa.

                3 - Regular: A intenção principal pode ser compreendida, mas existem ambiguidades pontuais, informações insuficientemente detalhadas ou problemas de organização que podem levar a interpretações diferentes.

                4 - Adequado: A instrução é clara e bem organizada, com objetivo compreensível e informações apresentadas em uma sequência lógica. Existem apenas pequenas ambiguidades ou omissões que dificilmente comprometem a compreensão geral.

                5 - Excelente: A instrução apresenta informações claras, explícitas, concisas e logicamente organizadas. O objetivo e os requisitos estão compreensíveis, sem ambiguidades relevantes que possam comprometer a interpretação da tarefa.

                Prompt inicial do usuário: "${userPrompt}"

                Retorne a avaliação neste formato estrito:
                - Clareza e Estrutura (1-5): [Apenas o número]
                - Evidências: [Justificativa]`,
                stream: false
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        throw new Error('Erro no Agente Avaliador de Clareza: ' + error.message);
    }
}

module.exports = { runClarityAgent };