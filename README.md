# M.EIC — Opcionais do 1º ano, 2º semestre

Página estática para decidir as 4 unidades curriculares opcionais do 1º Grupo de Opção do Mestrado em Engenharia Informática e Computação (FEUP), com todos os dados que normalmente estão espalhados pelo Sigarra reunidos num só sítio.

Regra do plano de estudos: além da Laboratório de Gestão de Projetos (obrigatória), há que escolher **4 UCs opcionais (24 ECTS)**, das quais **pelo menos 1 e no máximo 3** têm de ser da área científica Métodos Quantitativos e Gestão (MTDQTG).

## O que tem

- **Lista de cadeiras** — as 24 opções do grupo, com área científica, tipo/componentes de avaliação, horas de contacto, linguagens/ferramentas usadas, docentes e a distribuição de notas de 2025/26 (histograma + média + taxa de aprovação). Cada cadeira mostra os seus tópicos (DevOps, SDN, Transformers…). Filtro por tema e área, pesquisa por nome, tópico ou ferramenta, e ordenação por vários critérios (nome, área, peso de exame, peso de trabalho, nota média, taxa de aprovação). Clicar numa cadeira abre a ficha completa (objetivos, resultados de aprendizagem, programa e bibliografia).
- **Curiosidades** — superlativos calculados a partir dos dados (maior/menor média, maior/menor taxa de aprovação, mais estudantes avaliados, maior peso de exame, professor com mais cadeiras no grupo, quantas cadeiras não têm exame final).
- **Professores** — quem te vai dar aulas com as cadeiras que tens no Top, e todos os docentes de 2026/27, pesquisáveis por nome, cadeira ou área.
- **Organiza as tuas preferências** — board estilo kanban ("Por avaliar" / "Top escolhas" / "Descartadas") com drag-and-drop e botões alternativos, para ranquear as opções pessoalmente. Valida em tempo real se a seleção em "Top escolhas" cumpre a regra das 24 ECTS e da área de Gestão. O botão "Completa por mim" preenche o que falta com uma combinação válida, a partir dos temas escolhidos e sem mexer no que já está no Top. Com 2 ou mais no Top aparece uma tabela a compará-las lado a lado.
- **Grupo** — cada pessoa cria conta com um clique e vê as "Top escolhas" dos outros, o que tem em comum com cada um e as cadeiras mais escolhidas.
- **Link da lista** — partilha as tuas escolhas por link, sem conta.
- **Resumo final da escolha** — assim que tens 4 cadeiras válidas em "Top escolhas", aparece um resumo com créditos totais, número de áreas diferentes, nota média e taxa de aprovação combinadas, o "perfil de avaliação" do semestre (peso agregado de exame vs. trabalho/projeto/teste) e todas as tecnologias que vais aprender. Tem um botão para copiar o resumo como texto.
- **Guardar / carregar escolhas** — exporta o teu ranking para um ficheiro `meic-escolhas.json` (sem conta nem servidor) e importa-o noutro computador ou browser.

Sem conta, tudo fica no `localStorage` do browser. Com conta, vão para o Supabase o nome, a nota, o estado e as "Top escolhas", que qualquer pessoa com o link do site consegue ver. As descartadas nunca saem do browser.

## Ligar as contas (Supabase)

1. No projeto Supabase, abre **SQL Editor**, cola o `supabase/optativas.sql` e carrega em **Run**. Cria a tabela `optativas`; se usares o projeto do guia de Erasmus, os dados de lá não são tocados.
2. Confirma que **Authentication > Sign In / Providers > Allow anonymous sign-ins** está ligado.
3. Para usar outro projeto, muda o endereço e a chave pública em `js/config.js`. Nunca ponhas aí a `service_role`.

Para poderes apagar contas de outros, cria a tua conta no site e corre `insert into public.admins values ('O-TEU-ID');` (o id está em `select user_id, nome from public.optativas;`). A conta deste site é diferente da do Erasmus, por isso o id também é.

A conta fica presa ao browser onde foi criada: noutro browser, ou se limpares os dados, começas de novo.

## Links do SIGARRA

Estão em `js/sigarra.js`, com o ano da ficha a que cada um aponta. VC não tem ficha própria e abre o plano de estudos. Quando saírem as fichas novas, basta trocar o número.

## Descrições e comparação com a LEIC

Estão em `js/descricoes.js`: o que se faz em cada cadeira, a que cadeiras da LEIC se parece e para quem é. Foram escritas a partir das fichas, não são oficiais; quem já fez a cadeira pode corrigir.

## Mudar os tópicos

Estão em `js/topicos.js`: `temas` são os filtros, `lista` é o que aparece em cada cadeira (os 4 primeiros na lista, todos na ficha).

## Dados

Extraídos manualmente do Sigarra da FEUP (fichas de unidade curricular do plano oficial do M.EIC, `pv_plano_id=31204`) e da distribuição de resultados de 2025/26 por UC. Algumas cadeiras (GSAI) não foram lecionadas em 2025/26 e por isso não têm dados de resultados.

## Correr localmente

Não precisa de build. São ficheiros estáticos (Google Fonts e Tabler Icons vêm por CDN); publica a pasta toda, não só o `index.html`.

```bash
python3 -m http.server 8092
```

e abrir `http://localhost:8092`.

## Stack

HTML + CSS + JavaScript puro (sem frameworks), com Supabase para as contas. Fonte: Archivo (Google Fonts). Cada área tem uma cor, definida nas variáveis `--a-…` do CSS. Ícones: Tabler Icons.
