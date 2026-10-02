const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runRefinerAgent(userPrompt) {
    try {
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você é um Agente Especialista em Engenharia de Prompt. Sua tarefa é reescrever e otimizar o prompt enviado pelo usuário abaixo, aplicando técnicas avançadas como: roleprompt (assumir a persona), chain-of-thought (cadeia de pensamento), few-shot prompting (fornecer exemplos de entrada e saída) e orientações de precisão técnica.
                
                Retorne apenas o prompt refinado e melhorado, explicações ou introduções adicionais.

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