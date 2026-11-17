const { runClarityAgent } = require('./clarityAgent');
const { runLinguisticAgent } = require('./linguisticAgent');
const { runTechnicalAgent } = require('./technicalAgent');

async function evaluateInput(userPrompt) {
    console.log("Avaliando Clareza...");
    const clarityResult = await runClarityAgent(userPrompt);

    console.log("Avaliando Linguística...");
    const linguisticResult = await runLinguisticAgent(userPrompt);

    console.log("Avaliando Técnico...");
    const technicalResult = await runTechnicalAgent(userPrompt);

    const res = clarityResult + "\n" + linguisticResult + "\n" + technicalResult;
    return res

    //return { clareza: clarityResult, linguistica: linguisticResult, técnico: technicalResult };
}

module.exports = { evaluateInput };