// Endpoint do painel do casal: repassa os dados da planilha (Apps Script) sem expor a chave ao navegador.
// A sessão é conferida no endpoint e no middleware. Variáveis: FIN_SHEETS_URL e FIN_SHEETS_KEY.
import { COOKIE, lerCookie, tokenValido } from '../lib/sessao.js';

// O Apps Script leva alguns segundos por chamada. Enquanto a função está aquecida, cada mês fica guardado
// por 60 s em memória: recarregar ou alternar meses não volta à planilha. Os dados nunca saem do servidor.
const memoria = new Map();
const VALIDADE = 60 * 1000;

export default async function handler(req, res) {
  if (!await tokenValido(lerCookie(req.headers.cookie, COOKIE))) {
    return res.status(401).setHeader('Cache-Control', 'no-store, private').json({ erro: 'nao_autorizado' });
  }
  res.setHeader('Cache-Control', 'no-store, private');
  const base = process.env.FIN_SHEETS_URL, key = process.env.FIN_SHEETS_KEY;
  if (!base || !key) return res.status(500).json({ erro: 'Variáveis FIN_SHEETS_URL e FIN_SHEETS_KEY não configuradas' });

  const mes = typeof req.query.mes === 'string' && /^\d{4}-\d{2}$/.test(req.query.mes) ? req.query.mes : '';
  const guardado = memoria.get(mes);
  if (guardado && Date.now() - guardado.em < VALIDADE) return res.status(200).json(guardado.dados);

  const url = base + '?key=' + encodeURIComponent(key) + (mes ? '&mes=' + mes : '');
  try {
    const r = await fetch(url, { redirect: 'follow' });
    const dados = await r.json();
    if (dados && dados.erro) return res.status(502).json({ erro: dados.erro });
    memoria.set(mes, { em: Date.now(), dados });
    return res.status(200).json(dados);
  } catch (e) {
    return res.status(502).json({ erro: 'Não foi possível ler a planilha' });
  }
}
