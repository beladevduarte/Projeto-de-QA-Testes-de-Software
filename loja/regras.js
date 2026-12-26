// Regras da loja. Cada "defeito" só existe quando é ligado de propósito pelo endereço.
export const DEFEITOS = {
  'BUG-01': 'O login revela quais usuários existem',
  'BUG-02': 'O total ignora a quantidade',
  'BUG-03': 'Um Pix vencido ainda pode ser pago',
  'BUG-04': 'O carrinho continua cheio depois do pagamento',
  'BUG-05': 'Remover um item tira outro do carrinho',
  'BUG-06': 'Sair não encerra a sessão',
};

export const PRODUTOS = [
  { id: 'caderno', nome: 'Caderno pautado', preco: 2490 },
  { id: 'caneca', nome: 'Caneca esmaltada', preco: 3990 },
  { id: 'mochila', nome: 'Mochila urbana', preco: 15900 },
  { id: 'garrafa', nome: 'Garrafa térmica', preco: 7950 },
];

// Credenciais de treino, mostradas na própria tela de entrada.
export const USUARIOS = { cliente: 'treino123', bloqueado: 'treino123' };

export const LIMITE = 10;
export const VALIDADE_PIX = 10 * 60 * 1000;

export function entrar(usuario, senha, defeito) {
  if (!usuario.trim()) return 'Informe o usuário.';
  if (!senha) return 'Informe a senha.';
  const existe = Object.hasOwn(USUARIOS, usuario.trim());
  if (!existe || USUARIOS[usuario.trim()] !== senha) {
    if (defeito('BUG-01') && existe) return 'Senha incorreta para este usuário.';
    return 'Usuário ou senha incorretos.';
  }
  return usuario.trim() === 'bloqueado' ? 'Esta conta está bloqueada. Fale com o atendimento.' : null;
}

export function mudarQuantidade(carrinho, id, diferenca) {
  const nova = Math.min(LIMITE, Math.max(1, (carrinho[id] ?? 0) + diferenca));
  return { ...carrinho, [id]: nova };
}

export function remover(carrinho, id, defeito) {
  const alvo = defeito('BUG-05') ? Object.keys(carrinho)[0] : id;
  return Object.fromEntries(Object.entries(carrinho).filter(([chave]) => chave !== alvo));
}

export function calcularTotal(carrinho, defeito) {
  return PRODUTOS.reduce((soma, p) => {
    const quantidade = carrinho[p.id] ?? 0;
    return soma + p.preco * (defeito('BUG-02') ? Math.min(quantidade, 1) : quantidade);
  }, 0);
}

export const criarPix = (valor, agora) => ({
  codigo: `PIX-DE-TREINO-SEM-VALOR-${valor}-${agora.toString(36).toUpperCase()}`,
  valor,
  vence: agora + VALIDADE_PIX,
});

export const podePagar = (pix, agora, defeito) => agora < pix.vence || defeito('BUG-03');
