// backend/server.js
const express = require('express');
const cors = require('cors');
const agentRoutes = require('./src/routes/agentRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static('/frontend'));

app.use('/api', agentRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server rodando na porta ${PORT}`));