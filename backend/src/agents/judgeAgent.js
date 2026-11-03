const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runJudgeAgent(userPrompt) {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você receberá uma instruções inicial de um usuário. Sua tarefa é avaliar a instrução do usuário com base nos critérios fornecidos. Lembre-se de sempre consultar estas instruções.
                Critérios de Avaliação:
                - Clareza e Estrutura (1-5): Caso a instrução seja ambígua ou mal estruturada, o modelo poderá gerar resultados que desviam do objetivo da tarefa. Este Critério avalia: 1 - Comunicação clara de informações-chave. A instrução deve apresentar todas as informações necessárias de forma explícita e concisa. 2 - Coerência Lógica - Instrução bem estruturada organiza as informações de maneira lógica, garantindo que o fluxo de ideias seja claro e intuitivo. Quando múltiplas informações são fornecidas, elas devem ser ordenadas de modo a refletir as etapas de raciocínio que se espera que o modelo siga.
                
                - Qualidade Linguística (1-5): A escrita de uma intrução influencia diretamente a qualidade da resposta gerada. Gramática deficiente ou frases mal estruturadas podem prejudicar a capacidade do modelo de compreender a tarefa de forma eficaz. Este Critério avalia: 1 - Precisão Gramatical: A instrução deve seguir as regras gramaticais para evitar ambiguidades. 2 - Fluidez e Coerência Sintática: O prompt deve ser natural e fluido, utilizando uma linguagem alinhada às convenções padrão. Frases abruptas ou desconexas podem confundir o modelo. 3 - Vocabulário: A instrução inicial deve ser elaborada sem uso de gírias evitar as possibilidades de interpretações erradas pelo modelo.
                
                - Contexto Técnico(1-5): Como o sistema atua no domínio da computação, a ausência de informações contextuais e técnicas pode levar o modelo a apresentar soluções inadequadas, incompatíveis com o ambiente de desenvolvimento ou que não atendam ao problema proposto.Este critério avalia se a instrução fornece informações suficientes para que o modelo compreenda o contexto da tarefa, identifique o problema a ser resolvido e considere as tecnologias e restrições envolvidas na elaboração da resposta. 1 - Contextualização: A instrução deve apresentar informações suficientes sobre o cenário em que a tarefa está inserida, deixando claro o objetivo pretendido, o objeto de estudo ou desenvolvimento e a questão específica que precisa ser resolvida. 2 - Especificidade Técnica: Quando pertinente à tarefa, a instrução deve identificar as linguagens de programação, ferramentas, frameworks, bibliotecas, plataformas ou tecnologias utilizadas, além de fornecer informações técnicas necessárias para orientar a elaboração de uma solução compatível com o ambiente apresentado. 3 - Questão ou objetivo: A instrução deve explicitar o que se espera como resultado, como depurar, otimizar, explicar, implementar, revisar ou comparar. O objetivo não pode ser deduzido apenas por inferência. 4 - Precisão terminológica: Os termos técnicos devem ser usados corretamente. O uso impreciso ou equivocado de um conceito técnico, que leve a interpretações diferentes, reduz a nota.
                
                Etapas de avaliação: 1. Leia atentamente a instrução do usuário e identifique sua intenção principal. Tenha em mente os critérios de avaliação durante a análise. 
                2. Atribua uma nota à instrução do usuário, sendo 1 a mais baixa e 5 a mais alta, com base nos critérios de avaliação.
                3. Para cada nota, inclua evidências linguísticas sobre a análise.

                Escala de Pontuações 1-5: Aplica a mesma interpreção para avaliação de cada critério definido anteriormente (Clareza e Estrutura, Qualidade Linguística e Contexto Técnico):

                1 - Ruim: O critério não é atendido. As falhas impedem a compreensão da tarefa ou a tornam irreconhecível. Instrução estruturada de forma vaga ou ambígua, totalmente desprovida de estrutura lógica, gramática adequada ou contexto computacional. O modelo falha na interpretação, resultando em desvio completo do objetivo da tarefa.

                2 - Insuficiente: A instrução apresenta deficiências significativas no critério avaliado, que podem prejudicar a compreensão da tarefa ou a qualidade da resposta gerada. O modelo precisaria assumir premissas significativas, o que resultaria em respostas superficiais.

                3 - Regular: A instrução atende parcialmente aos requisitos do critério avaliado, mas apresenta lacunas ou problemas que podem comprometer parcialmente o resultado.

                4 - Adequado: A instrução atende satisfatoriamente aos requisitos do critério avaliado, apresentando falhas pontuais que não comprometem a qualidade da resposta gerada. 

                5 - Excelente:  A instrução atende plenamente aos requisitos do critério avaliado, sem falhas relevantes que comprometam a compreensão da tarefa ou a qualidade da resposta esperada.

                Prompt inicial do usuário:"${userPrompt}"
                
                Formulário de avaliação (notas e evidências linguísticas):
                - Clareza e Estrutura (1-5):
                - Qualidade Linguística (1-5):
                - Contexto Técnico (1-5):`,
                stream: false,
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        throw new Error('Erro ao avaliar o prompt: ' + error.message);
    }
}

module.exports = { runJudgeAgent };