const express = require('express');
const router = express.Router();
const { runSpecialistAgent } = require('../agents/specialistAgent');

router.post('/agent', async (req, res) => {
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

module.exports = router;