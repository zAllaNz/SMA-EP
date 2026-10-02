async function enviarPergunta() {
    const pergunta = document.getElementById('pergunta').value;
    const divResposta = document.getElementById('resposta');
    divResposta.innerText = "Processando...";

    try {
        console.log("tá aqui?");
        const response = await fetch('http://localhost:3000/api/refine', {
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