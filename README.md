# Cripta de Ashenfall

Protótipo web 3D em desenvolvimento, destinado primeiro a celulares Android em orientação horizontal.

## Executar
Sirva os arquivos por um servidor estático (não abra o HTML como arquivo local). Three.js e os modelos são carregados por CDN; é necessária conexão com a internet. Versão pública de teste: https://equipealfaforte9-commits.github.io/Cripta-de-Ashenfall-Teste/

## Controles
- PC: WASD/setas para mover; espaço para atacar; teclas 1, 2 e 3 para habilidades.
- Celular: joystick à esquerda; botão ATACAR à direita; arraste o lado direito para girar a câmera.
- Habilidade 1: poção, recupera até 35 pontos de vida (recarga de 8 s).
- Habilidade 2: golpe giratório em inimigos próximos (recarga de 5 s).
- Habilidade 3: investida na direção em que o personagem está olhando (recarga de 3 s).
- Em navegadores móveis compatíveis, o primeiro toque tenta ativar tela cheia e travar a orientação horizontal. Se o navegador bloquear essa função, gire o aparelho manualmente.

## Equipamentos
- Painel de equipamento com elmo, armadura, asas, espada e escudo; espada e escudo começam equipados. Armadura, elmo e asas podem ser ativados no painel.
- Atributos de dano e defesa são recalculados ao equipar/remover peças. Armadura, escudo e elmo reduzem dano recebido; espada aumenta dano causado.
- Inventário com poções e equipamentos desbloqueados; peças encontradas podem ser equipadas ou guardadas no painel.
- Inimigos derrotados deixam fragmentos ósseos, ocasionalmente moedas antigas, poções e podem liberar uma peça de equipamento.
- Vida, experiência, itens e equipamentos são salvos localmente no navegador do aparelho. Limpar os dados do navegador pode apagar o progresso.
- As peças 3D são geometrias provisórias acopladas ao cavaleiro; modelos dedicados serão integrados em etapa posterior.

## Comerciante e economia
- Comerciante junto à ferraria; aproxime-se e toque em FALAR COM COMERCIANTE para abrir a loja.
- Compra de poções, elmo, armadura, escudo, espada e asas com moedas antigas; equipamentos comprados são liberados no inventário.
- Venda de fragmentos ósseos por 2 moedas cada. Compras e saldo são salvos localmente.

## Missões, diálogos e níveis
- Ancião próximo ao ponto inicial: aproxime-se e toque em FALAR COM O ANCIÃO para conversar e aceitar a missão.
- Missão inicial: aceitar o pedido do ancião e derrotar 3 esqueletos. Recompensa: 10 moedas antigas, 2 poções e 50 EXP.
- Cada esqueleto derrotado concede 25 EXP; a cada 100 EXP o personagem sobe um nível e recebe 3 moedas.
- Nível, experiência e progresso da missão são salvos localmente.

## Estado desta versão
- Cena 3D navegável com terreno, ruínas, iluminação, árvores, rochas, casas, taverna e ferraria.
- Cavaleiro 3D KayKit rigado, com animações de movimento e ataque.
- Três inimigos 3D KayKit com animações e comportamento de perseguição/ataque.
- Joystick, câmera por gesto, HUD, missão, vida e experiência.
- Habilidades de poção, golpe giratório e investida.
- Modelos externos carregados via CDN; é necessária conexão com a internet.
- O pacote Dark Fantasy Knight enviado anteriormente ainda não foi integrado; o cavaleiro KayKit permanece como personagem provisório.
- Créditos e licenças dos recursos: `CREDITS.md`.

## Limitações conhecidas
- A publicação no GitHub Pages foi concluída; ainda falta validar a execução visual e os controles em navegador Android/aparelho físico.
- A trava de orientação depende do suporte do navegador e pode exigir modo tela cheia.
- O salvamento é local ao navegador/aparelho; ainda não existe sincronização em nuvem, áudio ou servidor multiplayer.
