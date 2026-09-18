async function runSpecialistAgent(userPrompt) {
    try {
        const response = await fetch('http://ollama-cpu:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você é um agente de inteligência artificial especialista na área de conhecimento exata exigida pelo assunto da pergunta a seguir. Analise o tema do texto do usuário, assuma imediatamente o papel do profissional mais qualificado para respondê-lo e responda com máxima precisão técnica, mantendo um tom profissional e direto.

                Pergunta do usuário: "${userPrompt}"`,
                stream: false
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