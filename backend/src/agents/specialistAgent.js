const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

async function runSpecialistAgent(userPrompt) {
    try {
        console.log(OLLAMA_HOST);
        const response = await fetch(`${OLLAMA_HOST}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você é um agente de inteligência artificial especialista na área de computação, o usuário te passou uma pergunta com a especialidade em evidencia. Analise a questão por completo, identifique a subarea da computação, responda tudo que se pede no texto. Gere a resposta em tom técnico, não inclua simbolos descenessário (como **), tente estrutura a resposta em um ou dois parágrafos.
                Pergunta do usuário: "${userPrompt}"`,
                stream: false, 
                options:{
                    'temperature': 0.2
                },
            })
        });

        if (!response.ok) {
            throw new Error(`Erro na API do Ollama: ${response.statusText}`);
        }

        const data = await response.json();
        return data.response;
    } catch (error) {
        throw new Error('Falha no Agente Especialista: ' + error.message);
    }
}

module.exports = { runSpecialistAgent };