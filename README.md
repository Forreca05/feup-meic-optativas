# M.EIC — Opcionais do 1º ano, 2º semestre

Página estática para decidir as 4 unidades curriculares opcionais do 1º Grupo de Opção do Mestrado em Engenharia Informática e Computação (FEUP), com todos os dados que normalmente estão espalhados pelo Sigarra reunidos num só sítio.

Regra do plano de estudos: além da Laboratório de Gestão de Projetos (obrigatória), há que escolher **4 UCs opcionais (24 ECTS)**, das quais **pelo menos 1 e no máximo 3** têm de ser da área científica Métodos Quantitativos e Gestão (MTDQTG).

## O que tem

- **Lista de cadeiras** — as 23 opções do grupo, com área científica, tipo/componentes de avaliação, horas de contacto, linguagens/ferramentas usadas, docentes e a distribuição de notas de 2025/26 (histograma + média + taxa de aprovação). Filtro por área, pesquisa, e ordenação por vários critérios (nome, área, peso de exame, peso de trabalho, nota média, taxa de aprovação). Cada cadeira tem um botão "i" com a ficha completa (objetivos, resultados de aprendizagem, programa e bibliografia).
- **Curiosidades** — superlativos calculados a partir dos dados (maior/menor média, maior/menor taxa de aprovação, mais estudantes avaliados, maior peso de exame, professor com mais cadeiras no grupo, quantas cadeiras não têm exame final).
- **Professores** — quem dá cada cadeira em 2026/27, pesquisável por nome; clicar numa sigla abre a ficha completa dessa UC.
- **Organiza as tuas preferências** — board estilo kanban ("Por avaliar" / "Top escolhas" / "Descartadas") com drag-and-drop e botões alternativos, para ranquear as opções pessoalmente. Valida em tempo real se a seleção em "Top escolhas" cumpre a regra das 24 ECTS e da área de Gestão. Tem um botão "Escolhe por mim" que sugere aleatoriamente uma combinação válida para quem está indeciso.
- **Resumo final da escolha** — assim que tens 4 cadeiras válidas em "Top escolhas", aparece um resumo com créditos totais, número de áreas diferentes, nota média e taxa de aprovação combinadas, o "perfil de avaliação" do semestre (peso agregado de exame vs. trabalho/projeto/teste) e todas as tecnologias que vais aprender. Tem um botão para copiar o resumo como texto.
- **Guardar / carregar escolhas** — exporta o teu ranking para um ficheiro `meic-escolhas.json` (sem conta nem servidor) e importa-o noutro computador ou browser.

Tudo o que preenches fica guardado no `localStorage` do browser — não há backend, não sai daqui, a menos que uses "Guardar as minhas escolhas" para exportar um ficheiro.

## Dados

Extraídos manualmente do Sigarra da FEUP (fichas de unidade curricular do plano oficial do M.EIC, `pv_plano_id=31204`) e da distribuição de resultados de 2025/26 por UC. Algumas cadeiras (GSAI) não foram lecionadas em 2025/26 e por isso não têm dados de resultados.

## Correr localmente

Não precisa de build nem de dependências — é um único `index.html` autocontido (usa Google Fonts e Tabler Icons via CDN).

```bash
python3 -m http.server 8092
```

e abrir `http://localhost:8092`.

## Stack

HTML + CSS + JavaScript puro (sem frameworks). Fontes: Inter e Lexend (Google Fonts). Ícones: Tabler Icons.
