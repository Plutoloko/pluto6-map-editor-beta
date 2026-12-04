# PLUTO 6 — Editor de Mapas Taticos (Beta 1.0)

**Versao:** Beta 1.0 (04/12/2026)  
**Acervo incluso:** 255 folhas de tilesets e cenarios (incluindo 52 folhas de *Breath of Fire* e 16 folhas de *Breath of Fire II* em escala 3x / 48px pixel-art puro).

Editor 2D de mapas taticos 16-bit projetado para mesas de RPG (presenciais e virtuais), com fluxo de camadas e menu rapido estilo Canva, iluminacao dinamica com linha de visao, regras taticas por quadrado e exportacao pronta para **Roll20**, **Foundry VTT** e **PLUTO 6**.

---

## Como Abrir
1. Extraia **todo** o conteudo deste `.zip` mantendo a estrutura de pastas (`dungeon_edition/` e `assets/tilesets/` juntas).
2. Abra o arquivo `dungeon_edition/editor.html` no navegador (**Chrome**, **Edge** ou **Firefox**).
   - *Dica:* Se o navegador bloquear a exportacao de PNG/UVTT em arquivos locais (`file://`), abra a pasta raiz pelo **Live Server** (VS Code) ou rode `npx serve` no terminal dentro da pasta extraida.

---

## Interface & Fluxo de Trabalho
- **Paleta Esquerda (Tilesets):** busca instantanea pelo nome da folha (ex.: `ruins`, `bof1`, `bof2`, `B_`, `water`), selecao de 1 tile ou arraste de blocos `WxH` e controle de zoom da folha (`1x`, `1.5x`, `2x`).
- **Palco Central:** grade editavel com zoom focado no cursor, camera livre, **Modo Escuro** (visao de jogadores) e **Arte Limpa** (oculta marcadores taticos).
- **📎 Plutinho — Assistente:** passe o mouse sobre qualquer botao, aba ou campo para ver na hora o que ele faz. Pode ser minimizado no botao `–`.
- **Painel Direito:**
  - **Camadas (Estilo Canva):** empilhe multiplos props no mesmo quadrado (ex.: vela sobre mesa, mesa sobre tapete). Alterne entre **Tudo** e **Em sobreposicao**, arraste os cartoes (`⋮⋮`) para mudar quem fica na frente ou atras, ou use os botoes rapidos `↑`, `↓` e `✕`.
  - **Inspetor Tatico:** edite terreno, cobertura, bloqueios, iluminacao dinamica, armadilhas, notas do mestre e mensagens de interacao.
  - **Exportacao VTT & Biblioteca:** salve mapas no navegador e exporte em PNG, UVTT ou JSON.

---

## Menu de Segundo Clique (Estilo Canva)
Clique com o **Botao Direito** em qualquer quadrado do mapa para soltar o pincel e abrir o menu rapido com submenus (`›`):
- **🎯 Puxar p/ Pincel (Conta-gotas):** carrega automaticamente a folha e o tile/prop exato daquele quadrado no seu pincel.
- **📋 Copiar (`Ctrl+C`) / 📌 Colar (`Ctrl+V`) / 📑 Duplicar (`Ctrl+D`):** duplica props preservando o piso embaixo e empilhando no topo.
- **🗑 Excluir camada de cima (`DELETE`):** remove em ordem: 1º Prop do topo -> 2º Piso -> 3º Marcadores.
- **📚 Camada `›`:** Trazer para a frente (Topo), Avancar 1 (`PgUp`), Recuar 1 (`PgDn`), Enviar para tras (Fundo).
- **🔄 Transformar `›`:** Girar `90°` / `-90°`, Espelhar Horizontal e Vertical.
- **🔒 Bloquear / Desbloquear Prop:** protege um prop contra exclusao ou rotacao acidental.
- **🌊 Terreno / Submerso `›`:** Piso, Parede, Pilastra, Agua Rasa (30% subm.) e Agua Funda (60% subm.).
- **⚠️ Armadilha `›`:** Nenhuma, Espinhos, Dardo, Runa ou Fosso.
- **💬 Adicionar/Editar Msg ao Interagir:** define o texto exibido quando o jogador interage com o quadrado (icone `💬` no mapa).
- **💡 Ligar / Desligar Luz** e **🎨 Copiar / Colar Regras Taticas**.

---

## Atalhos de Teclado e Mouse
| Atalho | Acao |
| :--- | :--- |
| **Clique Esquerdo (Folha)** | Seleciona 1 tile ou arrasta bloco `WxH` |
| **Clique Esquerdo (Mapa)** | Pinta / empilha prop / seleciona quadrado |
| **Botao Direito (Mapa)** | Solta o pincel e abre o Menu estilo Canva |
| **`Esc`** | Libera o seletor e volta para o modo Selecionar |
| **`Shift` + Arrastar** *(ou botao do meio)* | Move a camera (solta automaticamente ao largar `Shift`) |
| **`Ctrl` + Roda do Mouse** | Zoom in / Zoom out focado no cursor |
| **`Ctrl + C` / `Ctrl + V` / `Ctrl + D`** | Copiar / Colar / Duplicar prop ou tile |
| **`PageUp` / `PageDown`** | Envia prop selecionado para Frente / Tras (ordem Z) |
| **`Ctrl` + Setas** | Gira prop/tile selecionado e pincel em `90°` |
| **`Ctrl + I` / `Ctrl + K`** | Espelha na Horizontal / Vertical |
| **`Delete` / `Backspace`** | Apaga a camada de cima do quadrado selecionado |
| **`Ctrl + Z` / `Ctrl + Y`** | Desfazer / Refazer (ate 50 passos) |
| **`Ctrl` + Arrastar (Modo Selecionar)** | Pinta regras taticas em lote sobre varios quadrados |

---

## Ferramentas da Barra Superior
- **Pintar:** carimba pisos, agua ou empilha novos props.
- **Sala (Ret):** arraste um retangulo para criar uma sala com piso interno e paredes automaticas no perimetro.
- **Balde:** preenche toda uma area continua com 1 clique.
- **Borracha Area:** arraste um retangulo para limpar varios quadrados (respeitando props bloqueados).
- **Remover 1x1:** apaga camada por camada com 1 clique.
- **Selecionar (+Ctrl):** inspeciona um quadrado ou aplica regras em lote segurando `Ctrl`.
- **Modo Escuro:** alterna entre visao do Mestre e visao de jogadores com luz dinamica e sombras.
- **Arte Limpa:** oculta bordas taticas, armadilhas e icones de luz/mensagem para visualizar apenas a arte.

---

## Regras Taticas & Iluminacao Dinamica (Sistema PLUTO 6)
- **Paredes e Pilastras:** bloqueiam passagem e linha de visao; concedem Cobertura Alta (parede) ou Meia (pilastra) pelo lado voltado ao atacante.
- **Agua Rasa:** custo de movimento `2`, `30%` submerso, `-1` em furtividade.
- **Agua Funda:** custo de movimento `3`, `60%` submerso, `+1` em furtividade.
- **Furtividade:** `+2` adjacente a cobertura e `+2` no escuro (calculado automaticamente no inspetor e no JSON).
- **Iluminacao Dinamica:**
  - **Luz Forte:** comeca em 1 quadrado (centro) e cresce exponencialmente (`1q -> r1 -> r2 -> r4 -> r8 -> r12`).
  - **Luz Fraca:** cresce exponencialmente a partir da luz forte com queda gradual (`40% -> 30% -> 20%`), interrompida por paredes e pilastras.
  - **Intensidade e Cor:** ajuste fino de `10%` a `100%` com seletor de cor livre.
- **Armadilhas:** disparam ao entrar, ficam reveladas e nao rearmam por padrao.

---

## Exportacao para VTT e Engine
- **Exportar PNG:** gera a imagem final com camadas e iluminacao em **70px/quad (Roll20)** ou **140px/quad (HD / Foundry)**, com opcao de ligar/desligar a grade.
- **Exportar UVTT (`.dd2vtt`):** pacote universal contendo a imagem, **paredes de linha de visao** (`line_of_sight`) e **fontes de luz** prontas para importar em VTTs compativeis.
- **Exportar JSON:** arquivo tatico completo contendo `tacticalGrid`, `props` (com `zIndex`), `wallSegments`, `lights`, `traps`, `notes` e `interactions` (mensagens de interacao dos jogadores).

---

## Notas da Versao (Beta 1.0)
- Catalogo automatizado com 255 folhas de tilesets (incluindo packs coloridos 3x de *Breath of Fire I* e *II*).
- Empilhamento real de multiplos props por quadrado com painel de **Camadas estilo Canva** (abas *Tudo* e *Em sobreposicao* + arrastar e soltar).
- Menu de segundo clique estilo Canva com submenus, conta-gotas, bloqueio de prop, terreno/submerso, armadilhas e mensagens de interacao.
- Zoom focado no cursor (`Ctrl + Scroll`) e camera livre (`Shift + Arrastar`) com liberacao instantanea.
- Assistente interativo **Plutinho** com explicacao em tempo real ao passar o mouse nos controles.