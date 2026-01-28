var display = document.getElementById('resultado');

function adicionarNumero(valor) {
    var valorAtual = display.value;
    var novoValor = valorAtual + valor;
    display.value = novoValor;
}

function limpar() {
    display.value = '';
}

function apagar() {
    var textoAtual = display.value;
    var tamanho = textoAtual.length;
    var novoTexto = textoAtual.substring(0, tamanho - 1);
    display.value = novoTexto;
}

function calcular() {
    var expressao = display.value;
    expressao = expressao.replace('×', '*');
    
    var resultado = eval(expressao);
    
    if (resultado != null) {
        display.value = resultado;
    } else {
        display.value = 'Erro';
    }
}
