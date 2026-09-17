const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('/frontend'));

app.post('/api/agent', async (req, res) => {
    const { pergunta } = req.body;

    try {
        const respostaOllama = await fetch('http://ollama-cpu:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'llama3.1',
                prompt: pergunta,
                stream: false
            })
        });

        const data = await respostaOllama.json();
        res.json({ resposta: data.response });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro de comunicação com o LLaMA.' });
    }
});

app.listen(3000, () => console.log('Server rodando na porta 3000'));