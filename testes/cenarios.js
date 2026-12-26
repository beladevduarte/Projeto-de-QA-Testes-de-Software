// Um cenário por caso de teste. O mesmo código roda na loja correta e na loja com defeito.
import { expect } from '@playwright/test';

const abrir = (page, extra = '', tela = '') => page.goto(`/loja/${extra}${tela}`);
const preencher = async (page, usuario, senha) => {
  await page.getByLabel('Usuário').fill(usuario);
  await page.getByLabel('Senha').fill(senha);
  await page.getByRole('button', { name: 'Entrar' }).click();
};
const entrar = async (page, extra) => {
  await abrir(page, extra);
  await preencher(page, 'cliente', 'treino123');
  await expect(page.getByRole('heading', { name: 'Produtos' })).toBeVisible();
};
const adicionar = async (page, ...nomes) => {
  for (const nome of nomes) await page.getByRole('button', { name: `Adicionar ${nome}` }).click();
};
const abrirCarrinho = (page) => page.getByRole('link', { name: /Carrinho/ }).click();
const gerarPix = async (page, extra) => {
  await entrar(page, extra);
  await adicionar(page, 'Caneca');
  await abrirCarrinho(page);
  await page.getByRole('button', { name: 'Pagar com Pix' }).click();
  await expect(page.getByRole('heading', { name: 'Pagar com Pix' })).toBeVisible();
};
const pagar = (page) => page.getByRole('button', { name: 'Simular pagamento' });
const alerta = (page) => page.getByRole('alert');

export const CENARIOS = {
  'CT-01': ['Entrar com credenciais válidas', async (page, extra) => {
    await entrar(page, extra);
    await expect(page.getByRole('button', { name: 'Sair' })).toBeVisible();
  }],
  'CT-02': ['Recusar credenciais erradas sem dizer qual campo errou', async (page, extra) => {
    await abrir(page, extra);
    await preencher(page, 'cliente', 'errada');
    await expect(alerta(page)).toHaveText('Usuário ou senha incorretos.');
    await preencher(page, 'ninguem', 'errada');
    await expect(alerta(page)).toHaveText('Usuário ou senha incorretos.');
  }],
  'CT-03': ['Exigir usuário e senha', async (page, extra) => {
    await abrir(page, extra);
    await preencher(page, '', '');
    await expect(alerta(page)).toHaveText('Informe o usuário.');
    await preencher(page, 'cliente', '');
    await expect(alerta(page)).toHaveText('Informe a senha.');
  }],
  'CT-04': ['Barrar conta bloqueada', async (page, extra) => {
    await abrir(page, extra);
    await preencher(page, 'bloqueado', 'treino123');
    await expect(alerta(page)).toContainText('bloqueada');
  }],
  'CT-05': ['Pedir login para quem abre o carrinho pelo endereço', async (page, extra) => {
    await abrir(page, extra, '#carrinho');
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();
  }],
  'CT-06': ['Encerrar a sessão ao sair', async (page, extra) => {
    await entrar(page, extra);
    await page.getByRole('button', { name: 'Sair' }).click();
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();
  }],
  'CT-07': ['Somar preço vezes quantidade', async (page, extra) => {
    await entrar(page, extra);
    await adicionar(page, 'Caderno', 'Caderno', 'Mochila');
    await abrirCarrinho(page);
    await expect(page.getByTestId('total')).toHaveText(/^R\$\s208,80$/);
  }],
  'CT-08': ['Manter a quantidade entre 1 e 10', async (page, extra) => {
    await entrar(page, extra);
    await adicionar(page, 'Garrafa');
    await abrirCarrinho(page);
    await expect(page.getByRole('button', { name: 'Diminuir Garrafa' })).toBeDisabled();
    const mais = page.getByRole('button', { name: 'Aumentar Garrafa' });
    for (let i = 0; i < 9; i += 1) await mais.click();
    await expect(page.getByLabel('Quantidade de Garrafa')).toHaveText('10');
    await expect(mais).toBeDisabled();
  }],
  'CT-09': ['Remover só o item escolhido', async (page, extra) => {
    await entrar(page, extra);
    await adicionar(page, 'Caderno', 'Mochila');
    await abrirCarrinho(page);
    await page.getByRole('button', { name: 'Remover Mochila' }).click();
    await expect(page.getByRole('listitem')).toHaveCount(1);
    await expect(page.getByRole('listitem')).toContainText('Caderno');
  }],
  'CT-10': ['Impedir pagamento com o carrinho vazio', async (page, extra) => {
    await entrar(page, extra);
    await abrirCarrinho(page);
    await expect(page.getByText('Seu carrinho está vazio.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Pagar com Pix' })).toBeDisabled();
  }],
  'CT-11': ['Gerar Pix com o valor do carrinho e prazo de 10 minutos', async (page, extra) => {
    await page.clock.install();
    await gerarPix(page, extra);
    await expect(page.getByTestId('valor')).toHaveText(/^R\$\s39,90$/);
    await expect(page.getByTestId('codigo')).toContainText('PIX-DE-TREINO');
    await expect(page.getByRole('status')).toHaveText(/Vence em (10:00|9:5\d)/);
  }],
  'CT-12': ['Confirmar o pagamento e esvaziar o carrinho', async (page, extra) => {
    await gerarPix(page, extra);
    await pagar(page).click();
    await expect(page.getByRole('heading', { name: 'Pagamento confirmado' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Carrinho/ })).toHaveText('Carrinho (0)');
  }],
  'CT-13': ['Recusar um Pix vencido', async (page, extra) => {
    await page.clock.install();
    await gerarPix(page, extra);
    await page.clock.fastForward('10:01');
    await expect(page.getByRole('status')).toContainText('Código vencido');
    await expect(pagar(page)).toBeDisabled();
  }],
  'CT-14': ['Gerar um código novo depois do vencimento', async (page, extra) => {
    await page.clock.install();
    await gerarPix(page, extra);
    const antigo = await page.getByTestId('codigo').textContent();
    await page.clock.fastForward('10:01');
    await page.getByRole('button', { name: 'Gerar novo código' }).click();
    await expect(page.getByTestId('codigo')).not.toHaveText(antigo);
    await expect(pagar(page)).toBeEnabled();
  }],
  'CT-15': ['Comprar usando só o teclado', async (page, extra) => {
    await abrir(page, extra);
    await page.getByLabel('Usuário').focus();
    await page.keyboard.type('cliente');
    await page.keyboard.press('Tab');
    await page.keyboard.type('treino123');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: 'Produtos' })).toBeVisible();
    await page.getByRole('button', { name: 'Adicionar Caderno' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Adicionar Caderno' })).toBeFocused();
    await expect(page.getByRole('link', { name: /Carrinho/ })).toHaveText('Carrinho (1)');
  }],
  'CT-16': ['Caber na tela do celular', async (page, extra) => {
    await page.setViewportSize({ width: 360, height: 720 });
    await gerarPix(page, extra);
    for (const tela of ['pix', 'carrinho', 'produtos']) {
      await page.goto(`/loja/${extra}#${tela}`);
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(sobra, tela).toBeLessThanOrEqual(0);
    }
  }],
};

// Qual caso de teste precisa falhar quando o defeito existe.
export const DETECTADO_POR = {
  'BUG-01': 'CT-02', 'BUG-02': 'CT-07', 'BUG-03': 'CT-13', 'BUG-04': 'CT-12', 'BUG-05': 'CT-09', 'BUG-06': 'CT-06',
};
