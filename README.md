Projeto: Batalha Pokémon

Resumo:
Jogo simples de batalha entre dois Pokémons, criado com HTML, CSS e JavaScript. O jogador escolhe um Pokémon (pelo nome), entra em tela cheia e enfrenta um adversário aleatório. Cada personagem tem vida, ataque e defesa; o combate usa fatores randômicos para calcular dano, cura automática em defesa bem-sucedida e um log que mostra as ações da batalha.

Funcionalidades principais

Seleção de Pokémon pelo nome (busca usando PokéAPI).

Tela de jogo em fullscreen com animações básicas (ataque e efeito de dano).

Sistema de atributos: vida (life), ataque (attack), defesa (defense) e vida máxima (maxLife).

Turnos controlados (1 e 2) com botões de atacar habilitados/desabilitados conforme o turno.

Cálculo randômico de ataque/defesa e aplicação de dano.

Cura parcial automática quando um defensor bloqueia totalmente o ataque.

Barra visual de vida (lifebar) atualizada em tempo real.

Log com as últimas mensagens de evento (últimos 5 registros).

Mensagem de vitória e opção de reiniciar.

Estrutura do projeto (arquivos)

index.html — marcação do jogo (menu, inputs, área de jogo, lifebars, log e mensagem de vitória).

assets/css/style.css — estilos visuais e classes para animações (atacando, dano, lifebars, layout).

assets/js/script.js — toda a lógica do jogo: classes (Character, Pokemon, PokemonInimigo, Log, Stage), chamadas à PokéAPI, controle de fullscreen, eventos de botão e renderização.

assets/imgs/ — imagens e battle-background.gif (background), favicon, sprites fallback (se houver).

Como jogar (instruções rápidas)

No campo de texto, digite o nome do Pokémon (ex.: pikachu) e clique em Entrar em Tela Cheia.

O jogo carrega o seu Pokémon (animação de costas) e escolhe um inimigo aleatório (animação frontal).

Use o botão Atacar quando for o seu turno. O turno alterna conforme o resultado do ataque.

Acompanhe a barra de vida e as mensagens no log. Quando a vida de um Pokémon chegar a 0, aparece a tela de vitória.

Tecnologias usadas

HTML5, CSS3, JavaScript (ES6+).

Consumo de API pública: PokéAPI para buscar dados e sprites dos Pokémons.

Manipulação do DOM e Fullscreen API.

Possíveis melhorias (próximos passos)

Tratar erros de rede / Pokémon não encontrado com mensagens amigáveis.

Adicionar efeitos sonoros e sprites melhores.

Balanceamento de atributos e implementação de skills especiais.

IA de inimigo mais sofisticada (habilidades, uso de itens).

Tela de seleção com imagens em vez de input textual.

Salvar estatísticas (vitorias/derrotas) no localStorage.

Melhorar UX — feedbacks visuais e animações mais suaves.

Observações técnicas

Certifique-se que o getter life retorna número (não string) para evitar problemas nos cálculos e na lógica de habilitar/desabilitar botões.

Use .toFixed(2) apenas na hora de exibir (no update()), mantendo o valor interno como Number.
