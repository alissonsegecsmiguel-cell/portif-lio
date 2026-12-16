# HANDOFF

Atualizado em 16/12/2026 (America/Sao_Paulo).

## Publicação

- 15/12/2026: o card do sistema financeiro (bb4e633) foi publicado e conferido no domínio público, com vídeo de demonstração e links recíprocos entre o sistema e a aula.

- 15/12/2026: as ferramentas nos cards de Sites (4944a96) foram publicadas e conferidas no domínio público, com logos locais monocromáticos e quebra de linha no celular.

- 14/12/2026: a nova chamada de Aulas (57bc6b8) foi publicada e conferida no domínio público, com o destaque sobre funis de marketing e o rótulo superior simplificado.
- 14/12/2026: a correção da primeira dobra em telas baixas (d87836f) foi publicada e conferida no domínio público, com cursor e crase ajustados e composição preservada no celular e nas telas grandes.
- 14/12/2026: a aula sobre a construção de um sistema financeiro (06fe494) foi publicada em Mais aulas e conferida no domínio público, com grade de quatro, duas e uma coluna conforme a largura.
- 10/12/2026: o título da aula de lançamento pago (d185e76) foi sincronizado com o YouTube, publicado e conferido no domínio público.
- 10/12/2026: o ensaio em artigo e vídeo no Sobre (628e783) foi publicado e conferido no domínio público, com reprodução coordenada com as aulas.
- 09/12/2026: a correção e2ee2a1, que oculta capa e botão enquanto o iframe reproduz, foi publicada e conferida no domínio público.
- 09/12/2026: publicados dois destaques de Aulas, três aulas complementares, o ajuste do nome no Sobre e o fluxo de trabalho direto na main. Conferidos no domínio público, com revisão dos controles durante a reprodução.
- 04/12/2026: dev integrada na main a pedido do usuário, com Aulas na segunda dobra, quatro vídeos, card editorial no Sobre e reforço de proteção nas rotas do painel. Publicação conferida no domínio público.
- 12/11/2026: dev integrada na main a pedido do usuário, com as seções Sites e Aulas.

## Estado do site

- Reforço de proteção nas rotas do painel.

- O portfólio em /portfolio permanece público.
- O projeto é estático, com HTML, CSS e JavaScript em portfolio/index.html.
- Sites e Aulas foram publicados na main em 12/11/2026. Os ajustes de 04/12/2026 também estão publicados na main.
- A próxima evolução do painel será uma área com acesso por login.

## Sites

- Seção #sites (05), entre Cases e Habilidades, com o link "Sites" no menu, entre Resultados e Habilidades.
- Seis cards: Caderninho na Mão, Igreja Kemuel, App da Igreja Kemuel, Plataforma financeira privada, Sistema financeiro da agência e Este portfólio. O primeiro é o destaque.
- Cada card tem um vídeo curto dentro de uma moldura de navegador, com exceção do app da Kemuel, que usa uma moldura genérica de celular. No computador, o lado do vídeo alterna; no celular, o vídeo fica em cima.
- Vídeos em portfolio/assets/sites/: MP4 (H.264) e WebM (VP9), com 8 a 12 segundos, sem áudio e com até 1,5 MB cada, além de um poster WebP do primeiro quadro.
- Os vídeos carregam e tocam somente com o card visível e pausam fora da tela. Com a pausa global ou o movimento reduzido, fica só o poster.
- O card da plataforma privada não tem link. No lugar do botão, mostra um selo de acesso restrito. O vídeo usa somente nomes genéricos e números fictícios, e a moldura mostra "painel privado".
- O card do sistema financeiro usa exclusivamente o modo de demonstração, com seis quadros revisados antes do uso. Mostra a nota "Vídeo gravado com dados fictícios." e o selo "Uso interno · sem acesso público". Sua lista de ferramentas é Claude, Codex, Claude Code, React, Supabase, GitHub e Vercel.
- O card #site-sistema-financeiro e a aula #aula-sistema-financeiro têm links recíprocos com foco visível, sem iniciar a aula automaticamente.
- O card #site-app-kemuel fica após o site da igreja, com vídeo vertical de 390 × 844, apenas dados fictícios e silhuetas neutras. O exemplo está no design system; a reprodução reutiliza o controle dos vídeos de Sites.
- O app mostra Claude Code, Codex, Vercel, GitHub, Supabase e Resend, nessa ordem. "Ver a tela de entrada" abre apenas o acesso público em nova aba; o selo informa "Acesso só para membros". Card e aula #aula-app-kemuel têm links recíprocos com foco visível, sem iniciar o player.
- O vídeo do portfólio foi gravado da prévia local, antes da inclusão das seções novas.
- Os seis cards usam "Ferramentas utilizadas" no lugar das etiquetas em pílula. A lista mantém o nome de cada ferramenta e logos monocromáticos de 18 px no tom secundário, com quebra natural de linha.
- Caderninho, Igreja Kemuel e Este portfólio mostram Claude, ChatGPT, Google Flow, Codex, Claude Code, GitHub e Vercel. A plataforma privada mostra Claude, Codex, Claude Code, Google Apps Script, GitHub e Vercel. As ordens seguem essa sequência; n8n não faz parte dessas listas.
- Os símbolos do Simple Icons são compartilhados dentro de cada HTML, sem requisições externas ou adicionais. Codex e ChatGPT usam OpenAI; Claude Code usa Claude. Google Flow aparece somente pelo nome. Fontes e licença CC0-1.0 estão em portfolio/assets/site-tools-LICENSE.txt.

## Aulas

- O destaque da abertura é "Aulas completas sobre como penso os funis de marketing.". O rótulo superior mostra somente "NO YOUTUBE".
- Seção #aulas (02), logo após a faixa de experts e antes de Experiência em números. O menu tem "Aulas" logo após "Visão geral".
- Dois destaques iguais: lançamento clássico (aCFcQ3DFVns) e lançamento pago (LiWZwOIjvtI), cada um com player 16:9, etiqueta, metadados, título e resumo próprios. Electric aparece nas etiquetas e nas bordas.
- "Mais aulas" apresenta OFvRgrIOJxo, GJlZF48zVc0, noJ61WgZPZ0, XNEiH2IzSBM e lqlG2EpRzDk nessa ordem, com título e resumo uma única vez por vídeo.
- Em 1440 px, as cinco aulas menores têm três colunas (3 + 2); em 1024 e 760 px, duas colunas. O ponto de mudança para duas colunas é 1100 px. Os dois destaques mantêm duas colunas até 801 px e empilham até 800 px. Até 600 px, as aulas menores usam linhas compactas com miniatura de 120 px; ao reproduzir, o player se expande para 16:9 no próprio local.
- Cada aula toca no seu lugar. O iframe youtube-nocookie só é criado depois do clique, com autoplay; iniciar outra aula remove o iframe anterior e restaura sua capa. A seleção antiga de cards foi removida.
- O controle de reprodução é compartilhado com o ensaio do Sobre: apenas um vídeo do YouTube permanece ativo por vez na página.
- As duas capas de destaque carregam sem lazy; as cinco menores continuam lazy. Datas e durações foram conferidas no YouTube, mantendo os títulos e resumos anteriores aprovados.
- Botões nativos com foco visível e teclado. Os efeitos usam transform e opacity com o easing do design system, respeitando pausa global e movimento reduzido. O exemplo do manual acompanha os sete players independentes das Aulas.
- Capa e botão ficam ocultos durante a reprodução, inclusive enquanto o iframe está carregando; ao iniciar outra aula, os controles anteriores reaparecem.
- A aula de sites mantém "Veja os sites que construí" para #sites. "Ver o canal" encerra a seção e abre o YouTube em nova aba.
- Os resumos das aulas aguardam revisão do autor.
- O título do destaque de lançamento pago foi sincronizado com o YouTube em 10/12/2026: "1h36 | tudo que precisa saber sobre lançamento pago [NÍVEL INTERMEDIÁRIO]". O nome acessível do botão e o exemplo no design system acompanham a alteração.
- A aula "Criei um sistema financeiro com Claude Code e Codex do zero" entrou após a aula de sites, com data 14/12/2026 e duração arredondada de 133 min, conferidas no YouTube. Resumo: "A construção de um sistema financeiro do zero, com Claude Code e Codex." Agora inclui "Veja o sistema na seção Sites" para o novo card.

- A aula "Como criar um aplicativo com IA do zero" (noJ61WgZPZ0) fica entre a aula de sites e a do sistema financeiro. Publicação em 16/12/2026 e duração arredondada de 125 min, conferidas no YouTube. Resumo: "A construção do app da Igreja Kemuel do zero, com Claude, Codex, Vercel e Supabase."

## Estrutura

- portfolio/index.html: página principal do portfólio.
- portfolio/assets/: imagens, vídeos, ícones e fontes utilizados pelo site.
- portfolio/assets/sites/: vídeos e posters da seção Sites.
- portfolio/assets/design_system_portifolio.html: referência de identidade visual. Agora inclui a moldura de navegador, a moldura de celular, o card de site, o selo privado e o player de aulas, com exemplo e especificação.
- vercel.json: rotas e configuração de publicação.
- serve.cjs: prévia local; passou a servir .webm como video/webm.
- .vercelignore: arquivos auxiliares excluídos do deploy.
- relatorios/: material local de revisão, fora do Git e do deploy.

## Decisões de copy e design

- O Sobre (08) inclui um card de ensaio após "Aprendi com", com o artigo "Por que Deus permite mal no mundo?" e o vídeo b29oyfgzoEE do canal Jovem Intelectual, fora da seção comercial de Aulas.
- O card mantém superfície Paper, borda e título Fraunces. O player reutiliza lesson-video, com capa lazy e iframe somente no clique; data e duração ficam abaixo da mídia. No computador, o vídeo ocupa cerca de 45% da grade à esquerda; no celular, fica acima do texto.
- "Ler o artigo" e "Ver o canal Jovem Intelectual" abrem em nova aba com aviso acessível. Os links ficam lado a lado no computador e empilhados até 800 px. A gravura e seu crédito foram retirados do card, e o arquivo sem uso foi removido.
- O exemplo do ensaio no design system acompanha o novo formato e compartilha a reprodução com as aulas do manual.

- Preservar a copy, a ordem dos cases e a hierarquia dos canais sociais aprovadas.
- Manter os tokens, as fontes e as curvas de movimento do design system.
- Preservar os ajustes de primeira dobra mobile, o carrossel de clientes e os botões de contato.
- Manter a pausa global de animações e a preferência por movimento reduzido.
- A primeira dobra em computadores com até 879 px de altura usa título menor, cena com altura automática e min-height:100svh. As regras de altura foram consolidadas depois da tipografia final, com a mesma especificidade. O texto mantém pelo menos 24 px de folga do cabeçalho e os botões pelo menos 16 px da barra inferior; a dobra cresce quando necessário.
- O cartão de prova nas telas baixas acompanha o limite visível da janela para permanecer acima do botão flutuante. A composição em 1440 × 900, 1920 × 950 e no celular é preservada.
- O cursor decorativo só aparece após receber a posição do primeiro movimento dentro da página; fica oculto na saída, na perda de foco, na pausa e no movimento reduzido. O apoio e as três metatags usam "da estratégia à operação".
- A futura área com login seguirá o mesmo design system.
- Numeração das seções: 02 Aulas, 03 Experiência, 04 Cases, 05 Sites, 06 Habilidades, 07 Como eu trabalho, 08 Sobre, 09 Perguntas, 10 Contato.
- Os botões dos sites usam o estilo secundário, para manter o WhatsApp como único CTA primário.
- Todo card novo da seção Sites usa o componente de ferramentas com nomes e logos monocromáticos, documentado com exemplo no design system, em vez das antigas etiquetas em pílula.

## Decisões registradas

- O repositório é público. Versionar apenas conteúdo apropriado para leitura pública.
- 04/12/2026: Todo trabalho na branch main. Commit e push em origin/main ao final de cada tarefa. Cada push publica o site; confirmar o deploy e revisar no site publicado. A branch dev não é mais usada.
- Ao final de cada tarefa, atualizar este handoff, revisar o conteúdo e as mensagens dos commits ainda não enviados e publicar somente conteúdo adequado para leitura pública.
- Registrar a publicação no HANDOFF no commit seguinte, sem criar um commit somente para esse registro.
- Manter os documentos auxiliares, portfolio/referenciais/ e relatorios/ fora do deploy pelas regras de .vercelignore.
- Preservar as alterações do usuário e descrever com precisão apenas mudanças e validações apropriadas para este documento público.
- Vídeos de projetos privados usam somente dados fictícios e nomes genéricos, conferidos quadro a quadro antes do uso.

## Validações desta entrega

- O card do app, a moldura de celular e as cinco aulas menores foram conferidos nas quatro larguras e nas duas URLs. Os links recíprocos têm foco visível sem autoplay; o novo player compartilha a regra de um vídeo ativo por vez. Seis quadros da demonstração foram revisados individualmente, com apenas dados fictícios. Pausa, retomada, visibilidade e movimento reduzido foram preservados.

- O novo card foi conferido nas quatro larguras e nas duas URLs, com cinco projetos, alternância da mídia e ferramentas locais. Os links recíprocos recebem foco visível por clique e teclado sem abrir o player. O vídeo respeita visibilidade, pausa global e movimento reduzido. O manual inclui a variante com nota de demonstração.

- As listas de ferramentas passaram nas quatro larguras e nas duas URLs: ordem e nomes corretos, logos monocromáticos visíveis, nomes acessíveis e quebra de linha sem rolagem horizontal. O exemplo do design system passou nas quatro larguras; a prévia por arquivo renderiza todos os logos. Scripts de vídeo e animação foram preservados.
- A primeira dobra foi conferida antes e depois nas 11 janelas da tarefa 08, nas duas URLs, sem sobreposição. Nas telas baixas de computador, a folga mínima medida foi 29 px abaixo do cabeçalho e 27 px antes da barra inferior. Comparação geométrica preservou celular e telas maiores. Cursor, pausa e movimento reduzido passaram nos testes de interação.
- A tarefa 07 foi validada localmente nas quatro larguras e nas duas URLs, com quatro aulas menores na ordem solicitada, capas alinhadas, teclado e apenas um iframe ativo entre Aulas e Sobre. Prints e relatório ficam fora do Git.
- O ensaio com artigo e vídeo foi validado localmente em /portfolio e /portfolio/, nas larguras 1440, 1024, 760 e 390, com reprodução coordenada com as aulas, teclado, pausa e movimento reduzido. O restante do Sobre foi preservado.
- A publicação de 04/12/2026 foi conferida em /portfolio e /portfolio/, nas larguras 1440, 1024, 760 e 390. Aulas, card editorial, imagens e navegação foram revisados no domínio público.
- Prévia local em /portfolio e /portfolio/, nas larguras 1440, 1024, 760 e 390: sem rolagem horizontal, sem erros no console e sem recursos quebrados.
- Nenhum iframe do YouTube antes do clique; troca de aula por clique e por teclado.
- Vídeos dos sites tocam só quando visíveis; com a pausa global e o movimento reduzido, fica só o poster.
- MP4 com HTTP Range nas duas URLs; abertura direta de portfolio/index.html com posters e vídeos funcionando.

## Próximas tarefas de copy e código

- Revisar os resumos das aulas.
- Aplicar os próximos refinamentos de copy solicitados pelo usuário.
- Planejar a evolução da área com login antes da implementação.
- Preservar a aparência do portfólio nas revisões de código e nos testes responsivos.

## Backlog

- Revisar os resumos das aulas e o texto editorial nos próximos refinamentos de copy.

## Pendências que dependem de pessoas

Itens sensíveis são acompanhados fora do repositório.
