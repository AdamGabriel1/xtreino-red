# 🏆 Xtreino Red

Site de acompanhamento do xtreino: classificação, ranking geral, times, jogadores e inscrições.

## ✨ Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Página inicial |
| `/classificacao` | Tabela de classificação |
| `/ranking-geral` | Ranking geral de jogadores |
| `/times` e `/times/[team]` | Lista de times e detalhes de cada um |
| `/jogadores` e `/jogadores/[player]` | Lista de jogadores e estatísticas individuais |
| `/inscricoes` | Inscrições na liga |

Os dados ficam em CSV, em `public/data/`:

- `jogadores.csv`: kills de cada jogador nas rodadas Q1, Q2 e Q3, por time e data
- `colocacoes.csv`: posição de cada time nas rodadas Q1, Q2 e Q3, por data

Os CSVs são lidos com **PapaParse** e transformados por funções em `src/lib/` (ranking, pontos, MVP, badges, estatísticas por jogador).

## 🧰 Tecnologias

- Next.js (App Router) com TypeScript
- Tailwind CSS, shadcn/ui e Radix UI
- PapaParse para leitura de CSV

## ▶️ Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # servidor de produção
npm run lint
```

## 📁 Estrutura resumida

```
src/
├── app/            # rotas (App Router)
├── components/     # home, layout, tables, ui
├── lib/            # regras de negócio: ranking, pontos, MVP, estatísticas
└── types/          # tipos de jogador e classificação
public/data/        # CSVs com os dados da liga
```
