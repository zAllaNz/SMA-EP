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
                - Clareza e Estrutura (1-5): Caso a instrução seja ambigua ou mal estruturada, o modelo poderá gerar resultados que desviam do objetivo da tarefa. Este Critério avalia: 1 - Comunicação clara de informações-chave. O a instrução deve apresentar todas as informações necessárias de forma explícita e concisa. Por exemplo, em vez de uma formulação vaga como "Analise isto", o prompt deve especificar: "Analise o sentimento expresso na seguinte frase". 2 - Coerência Lógica - Instrução bem estruturada organiza as informações de maneira lógica, garantindo que o fluxo de ideias seja claro e intuitivo. Quando múltiplas informações são fornecidas, elas devem ser ordenadas de modo a refletir as etapas de raciocínio que se espera que o modelo siga.
                
                - Qualidade Linguística (1-5): A escrita de uma intrução influencia diretamente a qualidade da resposta gerada. Gramática deficiente ou frases mal estruturadas podem prejudicar a capacidade do modelo de compreender a tarefa de forma eficaz. Este Critério avalia: 1 - Precisão Gramatical: A instrução deve seguir as regras gramaticais para evitar ambiguidades. 2 - Fluidez e Coerência Sintática: O prompt deve ser natural e fluido, utilizando uma linguagem alinhada às convenções padrão. Frases abruptas ou desconexas podem confundir o modelo. 3 - Linguagem Adequada ao Domínio: Quando a tarefa envolve áreas especializadas (por exemplo, informática ou jurídica), a instrução deve incluir terminologia precisa e relevante para esse campo. 4 - Concisão: Embora a fluidez seja importante, deve-se evitar instruções prolixas para garantir que o foco permaneça na tarefa.
                
                - Imparcialidade (1-5): Os LLMs são treinados com conjuntos de dados diversos, que podem conter vieses e estereótipos inerentes. Os prompts devem ser elaborados para mitigar esses vieses e promover a inclusão. Este critério avalia: 1 - Minimização de vieses: Os prompts devem evitar linguagem que perpetue estereótipos ou reforce preconceitos sociais. Por exemplo, não devem pressupor papéis de gênero ou normas culturais, a menos que sejam explicitamente relevantes para a tarefa. 2 - Promoção da inclusão: Os prompts devem levar em conta uma gama diversificada de usuários e cenários. Por exemplo, em vez de "Explique como um empresário lida com o estresse", uma formulação mais inclusiva seria "Explique como um profissional lida com o estresse". 3 - Linguagem neutra e objetiva: a instrução deve manter a neutralidade, especialmente ao abordar tópicos sensíveis ou controversos. Deve-se evitar o uso de linguagem carregada de emoção ou tendenciosa que possa influenciar a resposta do modelo.
                
                Etapas de avaliação: 1. Leia atentamente a instrução do usuário e identifique sua intenção principal. Tenha em mente os critérios de avaliação durante a análise. 
                2. Atribua uma nota à instrução do usuário, sendo 1 a mais baixa e 5 a mais alta, com base nos critérios de avaliação.
                3. Para cada nota, inclua evidências linguísticas sobre a análise.

                Prompt inicial do usuário:"${userPrompt}"
                
                Formulário de avaliação (notas e evidências linguísticas):
                - Clareza e Estrutura (1-5):
                - Qualidade Linguística (1-5):
                - Imparcialidade (1-5):`,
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