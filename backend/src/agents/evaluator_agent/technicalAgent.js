const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runTechnicalAgent(userPrompt) {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você receberá uma instruções inicial de um usuário. Sua tarefa é avaliar a instrução do usuário com base nos critérios fornecidos. Lembre-se de sempre consultar estas instruções.
                Critérios de Avaliação:

                - Contexto Técnico(1-5): Como o sistema atua no domínio da computação, a ausência de informações contextuais e técnicas pode levar o modelo a apresentar soluções inadequadas, incompatíveis com o ambiente de desenvolvimento ou que não atendam ao problema proposto.Este critério avalia se a instrução fornece informações suficientes para que o modelo compreenda o contexto da tarefa, identifique o problema a ser resolvido e considere as tecnologias e restrições envolvidas na elaboração da resposta. 1 - Contextualização: A instrução deve apresentar informações suficientes sobre o cenário em que a tarefa está inserida, deixando claro o objetivo pretendido, o objeto de estudo ou desenvolvimento e a questão específica que precisa ser resolvida. 2 - Especificidade Técnica: Quando pertinente à tarefa, a instrução deve identificar as linguagens de programação, ferramentas, frameworks, bibliotecas, plataformas ou tecnologias utilizadas, além de fornecer informações técnicas necessárias para orientar a elaboração de uma solução compatível com o ambiente apresentado. 3 - Questão ou objetivo: A instrução deve explicitar o que se espera como resultado, como depurar, otimizar, explicar, implementar, revisar ou comparar. O objetivo não pode ser deduzido apenas por inferência. 4 - Precisão terminológica: Os termos técnicos devem ser usados corretamente. O uso impreciso ou equivocado de um conceito técnico, que leve a interpretações diferentes, reduz a nota.

                Etapas de avaliação: 1. Leia atentamente a instrução do usuário e identifique sua intenção principal. Tenha em mente os critérios de avaliação durante a análise. 
                2. Atribua uma nota à instrução do usuário, sendo 1 a mais baixa e 5 a mais alta, com base nos critérios de avaliação e na escala de pontuação.
                3. Para cada nota, inclua evidências linguísticas sobre a análise.
                
                Escala de Pontuações:

                1 - Ruim: A instrução não fornece contexto suficiente para identificar o problema computacional ou o resultado desejado. As informações disponíveis são insuficientes para determinar o que precisa ser resolvido.

                2 - Insuficiente: A instrução apresenta uma ideia geral do problema, mas omite informações essenciais sobre seu contexto, objetivo ou aspectos técnicos relevantes (como stack utilizada, trecho de código, tema do problema). A elaboração de uma solução exigiria diversas suposições.

                3 - Regular: A instrução permite identificar o problema principal e o resultado esperado, mas apresenta lacunas em informações técnicas, restrições ou detalhes do contexto que podem influenciar de forma moderada na solução.

                4 - Adequado: A instrução apresenta contexto suficiente, objetivo definido e informações técnicas relevantes para orientar uma solução adequada. Existem pequenas lacunas ou imprecisões que provavelmente não comprometem o resultado.

                5 - Excelente: A instrução apresenta de forma clara o problema computacional, o contexto, o objetivo e as informações técnicas relevantes. Utiliza de técnicas de engenharia de prompt para guiar de forma eficiente o agente, especifica corretamente as tecnologias utilizadas, as condições de execução e as restrições da tarefa, sem apresentar imprecisões técnicas relevantes.

                Prompt inicial do usuário: "${userPrompt}"

                Retorne a avaliação neste formato estrito:
                - Contexto Técnico(1-5): [Apenas o número]
                - Evidências: [Justificativa]`,
                stream: false
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        throw new Error('Erro no Agente Técnico: ' + error.message);
    }
}

module.exports = { runTechnicalAgent };