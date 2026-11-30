let operacao = '';
let primeiroNumero = '';
let novoNumero = true;

function mostrarVisor(valor) {
    document.getElementById('visor2').innerText = valor;
}

function exibirNumero(numero) {
    let visor = document.getElementById('visor2');

    if (novoNumero) {
        visor.innerText = numero;
        novoNumero = false;
    } else {
        visor.innerText += numero;
    }
}

const numeros = [
    'btn0', 'btn1', 'btn2', 'btn3',
    'btn4', 'btn5', 'btn6', 'btn7',
    'btn8', 'btn9'
];

numeros.forEach(function(id) {
    document.getElementById(id).addEventListener('click', function() {
        let numero = id.replace('btn', '');
        exibirNumero(numero);
    });
});

function escolherOperacao(op) {
    let visor = document.getElementById('visor2');

    if (operacao !== '' && !novoNumero) {
        calcular();
    }

    primeiroNumero = visor.innerText;
    operacao = op;
    novoNumero = true;

    document.getElementById('visor1').innerText =
        primeiroNumero + ' ' + operacao;
}

document.getElementById('btndiv').addEventListener('click', function() {
    escolherOperacao('/');
});

document.getElementById('btnm').addEventListener('click', function() {
    escolherOperacao('*');
});

document.getElementById('btnmenos').addEventListener('click', function() {
    escolherOperacao('-');
});

document.getElementById('btna').addEventListener('click', function() {
    escolherOperacao('+');
});

function calcular() {
    let visor = document.getElementById('visor2');

    let numero1 = Number(primeiroNumero);
    let numero2 = Number(visor.innerText);
    let resultado;

    if (operacao === '+') {
        resultado = numero1 + numero2;
    } else if (operacao === '-') {
        resultado = numero1 - numero2;
    } else if (operacao === '*') {
        resultado = numero1 * numero2;
    } else if (operacao === '/') {
        if (numero2 === 0) {
            mostrarVisor('Erro');
            operacao = '';
            primeiroNumero = '';
            novoNumero = true;
            return;
        }

        resultado = numero1 / numero2;
    }

    resultado = Number(resultado.toPrecision(12));

    mostrarVisor(resultado);

    primeiroNumero = resultado;
    operacao = '';
    novoNumero = true;

    document.getElementById('visor1').innerText = '';
}

document.getElementById('btni').addEventListener('click', function() {
    if (operacao !== '') {
        calcular();
    }
});

document.getElementById('btnC').addEventListener('click', function() {
    primeiroNumero = '';
    operacao = '';
    novoNumero = true;

    document.getElementById('visor1').innerText = '';
    document.getElementById('visor2').innerText = '0';
});

const btnDecimal = document.getElementById('btndecimal');

if (btnDecimal) {
    btnDecimal.addEventListener('click', function() {
        let visor = document.getElementById('visor2');

        if (novoNumero) {
            visor.innerText = '0.';
            novoNumero = false;
        } else if (!visor.innerText.includes('.')) {
            visor.innerText += '.';
        }
    });
}

const btnApagar = document.getElementById('btnapagar');

if (btnApagar) {
    btnApagar.addEventListener('click', function() {
        let visor = document.getElementById('visor2');

        if (!novoNumero) {
            visor.innerText = visor.innerText.slice(0, -1);

            if (visor.innerText === '') {
                visor.innerText = '0';
                novoNumero = true;
            }
        }
    });
}

const btnSinal = document.getElementById('btnsinal');

if (btnSinal) {
    btnSinal.addEventListener('click', function() {
        let visor = document.getElementById('visor2');
        let valor = Number(visor.innerText);

        if (valor !== 0) {
            mostrarVisor(valor * -1);
        }
    });
}
