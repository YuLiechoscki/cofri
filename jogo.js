const minimo = 1;
const maximo = 50;
const limite = 7;

const form = document.querySelector('#palpite');
const numero = document.querySelector('#numero');
const tentar = document.querySelector('#tentar');
const reiniciar = document.querySelector('#reiniciar');
const mensagem = document.querySelector('#mensagem');
const medidor = document.querySelector('#medidor');
const restantes = document.querySelector('#restantes');
const marcas = document.querySelector('#marcas');
const vitrine = document.querySelector('#vitrine');
const cofre = document.querySelector('#cofre');
const estado = document.querySelector('#estado');
const vitoria = document.querySelector('#vitoria');
const resultado = document.querySelector('#resultado');

let senha;
let tentativas;
let encerrado;

for (let posicao = 0; posicao < limite; posicao++) {
  marcas.append(document.createElement('span'));
}

function atualizarContador() {
  const saldo = limite - tentativas;
  restantes.textContent = `${saldo} de ${limite}`;
  medidor.classList.toggle('alerta', !encerrado && saldo <= 2);
  Array.from(marcas.children).forEach((marca, posicao) => {
    marca.classList.toggle('gasta', posicao >= saldo);
  });
}

function iniciar() {
  // Math.random() vai de 0 (inclusive) a 1 (exclusive).
  // Arredondar para baixo e somar 1 inclui todos os inteiros de 1 a 50.
  senha = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
  tentativas = 0;
  encerrado = false;
  form.reset();
  numero.disabled = false;
  tentar.disabled = false;
  numero.removeAttribute('aria-invalid');
  mensagem.classList.remove('erro');
  mensagem.textContent = 'Digite um número inteiro para começar.';
  vitrine.classList.remove('aberto');
  cofre.src = 'cofre-fechado.png';
  cofre.alt = 'Cofre com a porta fechada';
  estado.textContent = 'Cofre bloqueado';
  atualizarContador();
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (encerrado) return;

  const palpite = numero.valueAsNumber;
  if (!numero.validity.valid || !Number.isInteger(palpite)) {
    numero.setAttribute('aria-invalid', 'true');
    mensagem.classList.add('erro');
    mensagem.textContent = 'Digite um número inteiro de 1 a 50.';
    numero.focus();
    return;
  }

  mensagem.classList.remove('erro');
  numero.removeAttribute('aria-invalid');
  tentativas++;
  const acertou = palpite === senha;
  encerrado = acertou || tentativas === limite;
  atualizarContador();

  if (encerrado) {
    numero.disabled = true;
    tentar.disabled = true;
  }

  if (acertou) {
    const unidade = tentativas === 1 ? 'tentativa' : 'tentativas';
    resultado.textContent = `Você descobriu a senha ${senha} em ${tentativas} ${unidade}.`;
    mensagem.textContent = resultado.textContent;
    cofre.src = 'cofre-aberto.png';
    cofre.alt = 'Cofre com a porta aberta';
    estado.textContent = 'Cofre desbloqueado';
    vitrine.classList.add('aberto');
    vitoria.showModal();
    return;
  }

  const dica = palpite < senha ? 'A senha é maior!' : 'A senha é menor!';
  if (encerrado) {
    mensagem.textContent = `${dica} Fim de jogo após ${tentativas} tentativas. A senha era ${senha}.`;
    reiniciar.focus();
    return;
  }

  const saldo = limite - tentativas;
  mensagem.textContent = dica;
  if (saldo === 2) mensagem.append(' Restam 2 tentativas.');
  if (saldo === 1) mensagem.append(' Última tentativa.');
  numero.value = '';
  numero.focus();
});

numero.addEventListener('input', () => {
  numero.removeAttribute('aria-invalid');
  mensagem.classList.remove('erro');
});
reiniciar.addEventListener('click', () => {
  iniciar();
  numero.focus();
});
vitoria.addEventListener('close', () => reiniciar.focus());
iniciar();
