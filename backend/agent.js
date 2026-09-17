// backend/agent.js
async function executarAgenteEspecialista(perguntaUsuario) {
    try {
        // Chamada para o Ollama injetando o comportamento dinâmico
        const respostaOllama = await fetch('http://ollama-cpu:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: `Você é um agente de inteligência artificial especialista na área de conhecimento exata exigida pelo assunto da pergunta a seguir. Analise o tema do texto do usuário, assuma imediatamente o papel do profissional mais qualificado para respondê-lo (por exemplo, um engenheiro sênior se for código, um historiador se for fatos históricos, etc.) e responda com máxima precisão técnica, mantendo um tom profissional e direto.

                Pergunta do usuário: "${perguntaUsuario}"`,
                stream: false
            })
        });

        const data = await respostaOllama.json();
        return data.response;
    } catch (error) {
        throw new Error('Erro ao processar o agente especialista: ' + error.message);
    }
}

module.exports = { executarAgenteEspecialista };