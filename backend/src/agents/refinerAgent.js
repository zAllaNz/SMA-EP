const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runRefinerAgent(userPrompt) {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você é um Agente Especialista em Engenharia de Prompts. Sua tarefa é reescrever e otimizar a instrução enviada pelo usuário, aplicando as seguintes técnicas de Engenharia de Prompts:

                    - Zero-Shot Prompting: reformule a instrução de maneira clara, objetiva e estruturada, explicitando a tarefa a ser realizada sem fornecer exemplos de entrada e saída.

                    - Role Prompting: atribua ao modelo um papel ou uma especialidade adequada ao contexto técnico e ao objetivo da instrução.

                    - Style Prompting: estabeleça orientações sobre o estilo, o tom, a linguagem e a estrutura da resposta esperada, considerando a natureza da solicitação do usuário.

                    Durante o refinamento, preserve a intenção original do usuário, as informações fornecidas e as restrições estabelecidas. Não introduza informações contextuais ou requisitos que não tenham sido fornecidos ou que não possam ser inferidos da instrução original.

                    Retorne exclusivamente o prompt refinado, sem explicações, comentários, introduções adicionais ou respostas à tarefa solicitada.

                Prompt original do usuário: "${userPrompt}"`,
                stream: false,
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        throw new Error('Erro ao refinar o prompt: ' + error.message);
    }
}

module.exports = { runRefinerAgent };