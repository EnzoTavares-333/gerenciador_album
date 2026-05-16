// Função para calcular porcentagem
function calcularPorcentagem(total, coladas) {
    let porcentagem = (coladas / total) * 100;
    return porcentagem.toFixed(1);
}

// Função para calcular faltantes
function calcularFaltantes(total, coladas) {
    let faltantes = total - coladas;
    return faltantes;
}

// Função para gerar mensagem motivacional
function gerarStatusMensagem(porcentagem) {
    if (porcentagem < 50) {
        return "📘 O álbum está no início, bora trocar!";
    } else if (porcentagem >= 50 && porcentagem < 100) {
        return "🔥 Falta pouco! Mais da metade já foi!";
    } else {
        return "🏆 ÁLBUM COMPLETO! Você é um mestre colecionador!";
    }
}

// Cálculo do custo sem repetidas
function calcularCustoEstimado(faltantes) {
    let pacotesNecessarios = Math.ceil(faltantes / 5);
    let custo = pacotesNecessarios * 7;
    return custo.toFixed(2);
}

// NOVA FUNÇÃO
// Calcula o custo considerando as repetidas
function calcularCustoComRepetidas(faltantes, repetidas) {

    let totalNecessario = faltantes + repetidas;

    let pacotesNecessarios = Math.ceil(totalNecessario / 5);

    let custo = pacotesNecessarios * 7;

    return custo.toFixed(2);
}

// Função principal
function atualizarPainel() {

    // Pegando valores dos inputs
    let total = Number(document.getElementById("totalFigurinhas").value);

    let coladas = Number(document.getElementById("figurinhasColadas").value);

    let repetidas = Number(document.getElementById("figurinhasRepetidas").value);

    // Chamando as funções
    let porcentagem = calcularPorcentagem(total, coladas);

    let faltantes = calcularFaltantes(total, coladas);

    let mensagem = gerarStatusMensagem(porcentagem);

    let custoEstimado = calcularCustoEstimado(faltantes);

    // NOVO CÁLCULO
    let custoComRepetidas = calcularCustoComRepetidas(faltantes, repetidas);

    // Exibindo resultados
    document.getElementById("resultado").innerHTML = `
        <h3>📊 Resultado do Álbum</h3>

        <p><strong>Total de Figurinhas:</strong> ${total}</p>

        <p><strong>Figurinhas Coladas:</strong> ${coladas}</p>

        <p><strong>Figurinhas Repetidas:</strong> ${repetidas}</p>

        <p><strong>Progresso:</strong> ${porcentagem}%</p>

        <p><strong>Faltam:</strong> ${faltantes} figurinhas</p>

        <p><strong>Status:</strong> ${mensagem}</p>

        <p><strong>💰 Custo sem repetidas:</strong> R$ ${custoEstimado}</p>

        <p><strong>💸 Custo considerando repetidas:</strong> R$ ${custoComRepetidas}</p>
    `;
}