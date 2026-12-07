async function enviarPergunta() {
    const pergunta = document.getElementById('prompt-input').value;
    const divResposta = document.getElementById('result-output');
    divResposta.innerText = "Processando...";

    try {
        const response = await fetch('http://localhost:3000/api/specialist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pergunta })
        });

        const data = await response.json();
        divResposta.innerText = data.resposta || data.error;
    } catch (error) {
        divResposta.innerText = "Erro na requisição: " + error.message;
    }
}