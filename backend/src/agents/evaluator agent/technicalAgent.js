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
                
                Escala de Pontuações:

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