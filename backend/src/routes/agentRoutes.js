const express = require('express');
const router = express.Router();
const { runSpecialistAgent } = require('../agents/specialistAgent');
const { runRefinerAgent } = require('../agents/refinerAgent');
const { runJudgeAgent } = require('../agents/judgeAgent');
const { evaluateInput } = require('../agents/evaluator_agent/evaluateInput');

router.post('/evaluate', async (req, res) => {
    const { pergunta } = req.body;

    if (!pergunta) {
        return res.status(400).json({ error: 'Nenhuma pergunta foi enviada para a avaliação.' });
    }

    try {
        const promptAnalisado = await evaluateInput(pergunta);
        res.json({ resposta: promptAnalisado });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.post('/judge', async (req, res) => {
    const { pergunta } = req.body;

    if (!pergunta) {
        return res.status(400).json({ error: 'Nenhuma pergunta foi enviada para a avaliação.' });
    }

    try {
        const promptAnalisado = await runJudgeAgent(pergunta);
        res.json({ resposta: promptAnalisado });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.post('/specialist', async (req, res) => {
    const { pergunta } = req.body;

    if (!pergunta) {
        return res.status(400).json({ error: 'Nenhuma pergunta foi enviada.' });
    }

    try {
        const result = await runSpecialistAgent(pergunta);
        res.json({ resposta: result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.post('/refine', async (req, res) => {
    const { pergunta } = req.body;

    if (!pergunta) {
        return res.status(400).json({ error: 'Nenhuma pergunta foi enviada para refinamento.' });
    }

    try {
        const promptRefinado = await runRefinerAgent(pergunta);
        res.json({ resposta: promptRefinado });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;