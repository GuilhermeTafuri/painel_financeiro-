const form = document.getElementById('form-movimentacao');
const inputDescricao = document.getElementById('descricao');
const inputValor = document.getElementById('valor');
const selectTipo = document.getElementById('tipo');
const lista = document.getElementById('lista');
const elSaldo = document.getElementById('saldo');
const elReceitas = document.getElementById('receitas');
const elDespesas = document.getElementById('despesas');

let movimentacoes = JSON.parse(localStorage.getItem('movimentacoes')) || [];

function formatar(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function salvar() {
  localStorage.setItem('movimentacoes', JSON.stringify(movimentacoes));
}

function atualizarResumo() {
  const receitas = movimentacoes
    .filter(m => m.tipo === 'receita')
    .reduce((soma, m) => soma + m.valor, 0);

  const despesas = movimentacoes
    .filter(m => m.tipo === 'despesa')
    .reduce((soma, m) => soma + m.valor, 0);

  elReceitas.textContent = formatar(receitas);
  elDespesas.textContent = formatar(despesas);
  elSaldo.textContent = formatar(receitas - despesas);
}

function renderizar() {
  lista.innerHTML = '';

  movimentacoes.forEach((mov, indice) => {
    const li = document.createElement('li');
    li.className = 'list-group-item';

    const descricao = document.createElement('span');
    descricao.textContent = mov.descricao;

    const direita = document.createElement('div');

    const valor = document.createElement('span');
    const sinal = mov.tipo === 'receita' ? '+ ' : '- ';
    valor.className = mov.tipo === 'receita' ? 'valor-receita' : 'valor-despesa';
    valor.textContent = sinal + formatar(mov.valor);

    const remover = document.createElement('button');
    remover.className = 'btn btn-sm btn-outline-danger ms-3';
    remover.textContent = 'Remover';
    remover.addEventListener('click', () => {
      movimentacoes.splice(indice, 1);
      salvar();
      renderizar();
    });

    direita.appendChild(valor);
    direita.appendChild(remover);
    li.appendChild(descricao);
    li.appendChild(direita);
    lista.appendChild(li);
  });

  atualizarResumo();
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const descricao = inputDescricao.value.trim();
  const valor = parseFloat(inputValor.value);
  if (!descricao || isNaN(valor) || valor <= 0) return;

  movimentacoes.push({
    descricao: descricao,
    valor: valor,
    tipo: selectTipo.value
  });

  salvar();
  renderizar();
  form.reset();
});

renderizar();
