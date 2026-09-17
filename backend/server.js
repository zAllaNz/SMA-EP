const express = require('express');
const cors = require('cors');
const { executarAgenteEspecialista } = require('./agent');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('/frontend'));

app.post('/api/agent', async (req, res) => {
    const { pergunta } = req.body;

    if (!pergunta) {
        return res.status(400).json({ error: 'Nenhuma pergunta foi enviada.' });
    }

    try {
        // Delega a tarefa para o módulo do agente
        const respostaFinal = await executarAgenteEspecialista(pergunta);
        res.json({ resposta: respostaFinal });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('Server rodando na porta 3000'));