import { DEFEITOS, LIMITE, PRODUTOS, calcularTotal, criarPix, entrar, mudarQuantidade, podePagar, remover } from './regras.js';

const pedido = new URLSearchParams(location.search).get('defeitos');
const ligados = pedido === 'todos' ? Object.keys(DEFEITOS) : (pedido ?? '').split(',').filter((d) => Object.hasOwn(DEFEITOS, d));
const defeito = (codigo) => ligados.includes(codigo);

const tela = document.getElementById('tela');
const $ = (s) => tela.querySelector(s);
const ler = (chave, padrao) => JSON.parse(sessionStorage.getItem(chave)) ?? padrao;
const gravar = (chave, valor) => sessionStorage.setItem(chave, JSON.stringify(valor));
const reais = (centavos) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
let relogio;

const telas = {
  entrar() {
    tela.innerHTML = `<section class="caixa estreita"><h1>Entrar</h1><form novalidate>
      <label for="usuario">Usuário</label><input id="usuario" autocomplete="username">
      <label for="senha">Senha</label><input id="senha" type="password" autocomplete="current-password">
      <button>Entrar</button><p class="erro" role="alert"></p></form>
      <p class="dica">Contas de treino: <b>cliente</b> e <b>bloqueado</b>. A senha das duas é <b>treino123</b>.</p></section>`;
    $('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const usuario = $('#usuario').value;
      const erro = entrar(usuario, $('#senha').value, defeito);
      if (erro) { $('.erro').textContent = erro; return; }
      gravar('sessao', usuario.trim());
      location.hash = 'produtos';
    });
  },
  produtos() {
    const carrinho = ler('carrinho', {});
    tela.innerHTML = `<h1>Produtos</h1><p class="sub">Escolha o que levar.</p><ul class="lista">${PRODUTOS.map((p) => `
      <li><span class="nome">${p.nome}<small>${reais(p.preco)}</small></span>
      <button data-id="${p.id}" aria-label="Adicionar ${p.nome}">${carrinho[p.id] ? `No carrinho: ${carrinho[p.id]}` : 'Adicionar'}</button></li>`).join('')}</ul>`;
    tela.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => {
      gravar('carrinho', mudarQuantidade(ler('carrinho', {}), b.dataset.id, 1));
      mostrar();
      $(`[data-id=${b.dataset.id}]`).focus();
    }));
  },
  carrinho() {
    const carrinho = ler('carrinho', {});
    const itens = PRODUTOS.filter((p) => carrinho[p.id]);
    tela.innerHTML = `<h1>Carrinho</h1>${itens.length ? '' : '<p class="sub">Seu carrinho está vazio.</p>'}
      <ul class="lista">${itens.map((p) => `<li data-item="${p.id}"><span class="nome">${p.nome}<small>${reais(p.preco)} cada</small></span>
        <span class="quantidade"><button class="leve" data-muda="-1" aria-label="Diminuir ${p.nome}" ${carrinho[p.id] <= 1 ? 'disabled' : ''}>−</button><output aria-label="Quantidade de ${p.nome}">${carrinho[p.id]}</output><button class="leve" data-muda="1" aria-label="Aumentar ${p.nome}" ${carrinho[p.id] >= LIMITE ? 'disabled' : ''}>+</button></span>
        <button class="leve" data-remove aria-label="Remover ${p.nome}">Remover</button></li>`).join('')}</ul>
      <p class="total"><span>Total</span><span data-testid="total">${reais(calcularTotal(carrinho, defeito))}</span></p>
      <button id="pagar" ${itens.length ? '' : 'disabled'}>Pagar com Pix</button>`;
    tela.querySelectorAll('[data-item]').forEach((li) => {
      const { item } = li.dataset;
      li.querySelectorAll('[data-muda]').forEach((b) => b.addEventListener('click', () => { gravar('carrinho', mudarQuantidade(carrinho, item, Number(b.dataset.muda))); mostrar(); }));
      li.querySelector('[data-remove]').addEventListener('click', () => { gravar('carrinho', remover(carrinho, item, defeito)); mostrar(); });
    });
    $('#pagar').addEventListener('click', () => {
      gravar('pix', criarPix(calcularTotal(carrinho, defeito), Date.now()));
      location.hash = 'pix';
    });
  },
  pix() {
    const pix = ler('pix', null);
    if (!pix) { location.hash = 'carrinho'; return; }
    tela.innerHTML = `<section class="caixa"><h1>Pagar com Pix</h1><p class="sub">Valor: <b data-testid="valor">${reais(pix.valor)}</b></p>
      <code data-testid="codigo">${pix.codigo}</code><p role="status" id="prazo"></p>
      <div class="acoes"><button id="simular">Simular pagamento</button><button class="leve" id="novo">Gerar novo código</button></div></section>`;
    const contar = () => {
      const falta = Math.max(0, Math.ceil((pix.vence - Date.now()) / 1000));
      $('#prazo').textContent = falta ? `Vence em ${Math.floor(falta / 60)}:${String(falta % 60).padStart(2, '0')}` : 'Código vencido. Gere um novo para continuar.';
      $('#simular').disabled = !podePagar(pix, Date.now(), defeito);
    };
    contar();
    relogio = setInterval(contar, 1000);
    $('#novo').addEventListener('click', () => { gravar('pix', criarPix(pix.valor, Date.now())); mostrar(); });
    $('#simular').addEventListener('click', () => {
      if (!podePagar(pix, Date.now(), defeito)) return contar();
      gravar('recibo', pix.valor);
      sessionStorage.removeItem('pix');
      if (!defeito('BUG-04')) sessionStorage.removeItem('carrinho');
      location.hash = 'recibo';
    });
  },
  recibo() {
    const valor = ler('recibo', null);
    if (valor === null) { location.hash = 'produtos'; return; }
    tela.innerHTML = `<section class="caixa"><h1>Pagamento confirmado</h1><p class="sub">Recebemos ${reais(valor)} por Pix, de mentira.</p><a href="#produtos">Voltar aos produtos</a></section>`;
  },
};

function mostrar() {
  clearInterval(relogio);
  const sessao = ler('sessao', null);
  const nome = location.hash.slice(1);
  const destino = !sessao ? 'entrar' : Object.hasOwn(telas, nome) && nome !== 'entrar' ? nome : 'produtos';
  if (location.hash !== `#${destino}`) { location.replace(`#${destino}`); return; }
  const itens = Object.values(ler('carrinho', {})).reduce((a, b) => a + b, 0);
  document.getElementById('menu').innerHTML = sessao ? `<a href="#carrinho">Carrinho (${itens})</a><button class="leve" id="sair">Sair</button>` : '';
  document.getElementById('sair')?.addEventListener('click', () => {
    if (defeito('BUG-06')) { sessionStorage.removeItem('carrinho'); telas.entrar(); document.getElementById('menu').innerHTML = ''; return; }
    sessionStorage.clear();
    location.hash = 'entrar';
  });
  telas[destino]();
}

const faixa = document.getElementById('faixa');
faixa.hidden = !ligados.length;
faixa.textContent = `Modo com defeitos: ${ligados.length} ${ligados.length === 1 ? 'defeito ligado' : 'defeitos ligados'} de propósito. Consegue achar?`;
const alternar = document.getElementById('alternar');
alternar.href = ligados.length ? './' : '?defeitos=todos';
alternar.textContent = ligados.length ? 'Usar a versão correta' : 'Usar a versão com defeitos';
addEventListener('hashchange', mostrar);
mostrar();
