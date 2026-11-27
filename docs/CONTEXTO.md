# Contexto do projeto: Jackson's Hub

Resumo para começar uma conversa nova com o Claude sem repetir o histórico. Mantenha este arquivo atualizado quando algo importante mudar.

Responda sempre em português. Você é especialista em jogos de luta e me ajuda a manter este hub.

## Projeto
- Guia de estudo de jogos de luta, bilíngue (EN/PT-BR), com Street Fighter 6 em profundidade: 34 capítulos e um guia para cada um dos 32 personagens.
- Repositório público: jacksonmartins12/fighting-games-hub (branch principal: main)
- Site: https://jacksonmartins12.github.io/fighting-games-hub/ (GitHub Pages)
- Prévia (artifact): https://claude.ai/artifact/NtWuC7vrmjLod1Hh9eM6hQ

## Minhas regras
- Trabalhe sempre num branch novo, com um commit por etapa, e atualize a prévia a cada etapa.
- Nunca faça merge na main sem a minha aprovação.
- Teste localmente antes de cada commit. Use lista de tarefas em trabalhos com várias etapas.
- Todos os caminhos devem ser relativos. O site precisa funcionar 100% fora do Claude, e o modo só com localStorage não pode quebrar.
- O texto dos capítulos fica no HTML; só os dados de personagem e o frame data carregam sob demanda.
- Não leia arquivos grandes inteiros; use scripts.
- Pare e pergunte antes de decisões irreversíveis ou que possam ir para qualquer lado.
- Precisão acima de tudo: não invente valores; acrescente só o que estiver confirmado; o resto vai para a lista de testes no jogo.
- Não altere dados conflitantes sem confirmar a fonte. Não diga que testou o que não testou. Não apresente auditoria parcial como completa. Não remova conteúdo sem justificativa. Não troque ferramentas que funcionam por versões simplificadas.
- Opinião de jogador entra marcada como opinião, com crédito e data.

## Fontes
- A Capcom é a fonte oficial e vence em frame data. O hub foi conferido com ela em 11/11/2026.
- Dados abertos do FAT (Frame Assistant Tool) completam as tabelas.
- SF6 Lab (sf6-lab.net, do Iori): tenho permissão para usar o conteúdo, mas não mencione a permissão no site. Os créditos ficam concentrados no capítulo "SF6 Lab: Guias e Créditos", sem repetir em cada seção.
- Toda fonte nova entra em `data/sources.js` e nas fontes do guia do personagem.

## Estrutura do código
- `build.py` roda `tools/validate.py` e gera `index.html` e `sw.js`. Para a prévia: `python3 build.py --artifact <arquivo>`.
- Capítulos: registrados em `src/site.json`; conteúdo em `src/content/en/<id>.html` e `src/content/pt/<id>.html`; títulos em `i18n/en.js` e `i18n/pt.js` (chave `chapter.<id>`). Moldura da página: `src/shell.html`.
- Personagens: `data/chars/<slug>.js` = um único objeto `{guide, frames, lab}`. Dado novo precisa ficar dentro desse objeto, porque as ferramentas leem do `"] = "` até o último `;`.
- Linha de golpe (`frames.m`), 16 campos: nome, numérica, clássica, tipo, startup, active, recovery, onHit, onBlock, dano, cancel, condição, projétil, alcance, scaling, invencibilidade.
- JS em `assets/js/` (core, nav, boot, roster, frames, setups, games, advanced, punish, matchup e outros); CSS em `assets/css/hub.css`.
- Ferramentas: `tools/validate.py`, `tools/fat_sync.py` (check/apply), `tools/capcom_compare.py`, `tools/capcom_add.py`.
- Testes: `node tests/run.mjs` (Playwright, 30 testes, sobe o próprio servidor).
- Commits: `git -c user.name=Jackson -c user.email=jacksonmartins12@users.noreply.github.com`
- Merge: `git checkout main && git merge --ff-only <branch> && git push origin main`; depois aguarde os checks e o deploy do Pages. Branches remotos não podem ser apagados pelo Claude; eu apago no GitHub.
- O progresso dos leitores fica no localStorage, com chaves `fgc-*` (exemplo: `fgc-last-spot`, `fgc-lang`).

## O que já existe (resumo)
- Capítulos do básico ao avançado: fundamentos, footsies, execução (notação numérica completa, menus do Modo Treino), exercícios de lab, estratégia, teoria dos jogos (com solver), oki e pressão (com fichas automáticas), glossário, quizzes, acompanhamento semanal, Calculadora de Punish e Ferramenta de Matchup.
- Conteúdo do SF6 Lab importado: rotas e visões gerais em cada guia, mais artigos e guias gerais no capítulo próprio.
- Recomendação do mod Training Mode Drill Share (PC, REFramework, v0.6) e do drillcodes.com, em Recursos e nos Exercícios de Lab.
- Akuma: comparação dos fireballs com os números da Capcom, objetivo no canto com o OD Adamant Flame e a visão do Nikotarou (note.com, marcada como opinião).
- UX: etiqueta compacta de módulo, ferramentas no topo, barra de atalhos nos guias, "Continuar de onde parou", barra lateral que acompanha o capítulo, caixas mais leves.
- Nome do hub: "Jackson's Hub" (o repositório e o endereço não mudaram).

## Pendências
1. Testes no jogo (`docs/AUDITORIA.md`, seção 7, item 9): meaty seguro contra reversal gravado; quanto do Drive se perde ao ser agarrado no Drive Parry (1 barra ou 1,5); se todo normal que cancela em especial também cancela em Drive Impact; option selects de pulo; Drive Reversal contra safe jump; meaty do Ryu "H Shoryuken, dash, Solar Plexus Strike" (pela conta do hub, um frame atrasado); nomes em português dos menus do Modo Treino; detalhes que só uma fonte descreve.
2. Outros itens abertos na mesma seção da auditoria: safe jump contra outros tipos de reversal; 25 marcações sem segunda fonte; Counter Hit e Punish Counter no scaling.
3. Traduzir para o português o conteúdo do SF6 Lab (por etapas, por personagem).
4. Rotina por patch: baixar de novo os dados da Capcom e do FAT, comparar, atualizar datas. A última atualização de balanceamento conhecida é de 3/8/2026.
5. Ideias ainda não aprovadas: roteiro de sessão para os testes no jogo; exercício para medir alcance no Modo Treino.
