# PLUTO 6 Tactics — Plano do Editor de Mapas (Rota Híbrida)

Documento de referência fixa para manter o estilo visual, as regras táticas e o roadmap do editor em `C:\PLUTO6_Trabalho\PLUTO6_v32_EXE\app\tactics\dungeon_edition\`.

---

## 1. Filosofia e Arquitetura (Rota Híbrida)
- **Base Visual:** Editor de Tilemap Tático 16-bit (grade fixa de quadrados com sprites de tilesets `tf_A5_ruins1`, `tf_B_ruins1` e `tf_A1_ruins`), combinado com ferramentas rápidas de construção e exportação padrão VTT.
- **Escopo Protegido:** Alterar apenas os arquivos de `dungeon_edition/` (`dungeon_edition_ui.js`, `editor.html`, `dungeon_edition.css`). **Não mexer** na Arena 3x3 nem nos cenários prontos do jogo.
- **Separação Cenário vs. Personagem:**
  - **Cenário (Editor):** Terreno, cobertura, bloqueio de passagem/visão, fontes de luz, armadilhas, props e anotações.
  - **Personagem (Jogo/Token):** Alcance de visão e visão no escuro pertencem aos tokens em combate, não ao editor de mapa.

---

## 2. Regras Táticas de Mesa por Quadrado (`cell`)
Cada quadrado `(gx, gy)` é um objeto tático completo:

| Elemento | Regra Fixa |
| :--- | :--- |
| **Piso (`floor`)** | Custo de movimento `1`, `0%` submerso, sem cobertura. |
| **Parede (`wall`)** | Bloqueia passagem e visão. Cobertura **alta**, contando apenas o lado voltado para o atacante. |
| **Pilastra (`pillar`)** | Bloqueia passagem e visão. Cobertura **meia**, contando apenas o lado voltado para o atacante. |
| **Água Rasa (`water_shallow`)** | Custo de movimento `2`, `30%` submerso, `-1` de furtividade (barulho). |
| **Água Funda (`water_deep`)** | Custo de movimento `3`, `60%` submerso, `+1` de furtividade. |
| **Furtividade** | `+2` junto a cobertura, `+2` no escuro (somados ao modificador do terreno). |
| **Luz** | Centro **forte (`bright`)** + **4 quadrados** de luz **fraca (`dim`)** em volta, interrompida por paredes e pilastras. Possui seletor de cor, slider de intensidade (`10%` a `100%`) e **Modo Escuro** (prévia da visão dos jogadores). |
| **Armadilha (`trap`)** | Dispara ao entrar, fica revelada e, por padrão, **não rearma** (`rearm: false`). |
| **Props (`prop` / `sprite`)** | Campos próprios de sprite, cobertura e bloqueio de passagem/visão por quadrado. |

---

## 3. Controles, Atalhos e UX Padrão
- **Folha de Tiles:** Arrastar com o botão esquerdo para selecionar 1 tile ou bloco `WxH`.
- **Pintar / Carimbar:** Clique esquerdo ou arrastar no mapa.
- **Apagar Tile:** Tecla `Delete` / `Backspace` no quadrado selecionado ou clique esquerdo no modo **Remover**.
- **Rotação:** `Ctrl + Setas` gira `90°` (tanto o pincel quanto o tile/prop já colocado no quadrado selecionado).
- **Espelhamento:** `Ctrl + I` (horizontal) e `Ctrl + K` (vertical) no pincel e no quadrado selecionado.
- **Inspecionar + Lote (`Ctrl`):** Segurar `Ctrl` e clicar/arrastar colore os quadrados com transparência conforme a propriedade; ao soltar `Ctrl`, aplica as regras em lote.
- **Histórico:** `Ctrl + Z` (Desfazer) e `Ctrl + Y` (Refazer).
- **Câmera:** `Shift + Arrastar` ou botão do meio para mover; `Scroll` para zoom.
- **Assistente (Plutinho):** Balão flutuante minimizável no canto inferior direito narrando comandos e exibindo cola rápida de atalhos.

---

## 4. Roadmap da Rota Híbrida (Próximas Fases)

### Fase 1 — Ferramentas Rápidas de Construção
- [x] **Pincel de Retângulo / Sala:** Arrastar no mapa para criar uma sala inteira com piso interno e paredes automáticas no perímetro.
- [x] **Borracha de Área:** Arrastar retângulo para limpar tiles/props de uma vez.
- [x] **Preenchimento Contínuo (`Flood Fill`):** Preencher piso ou água dentro de uma área fechada com 1 clique.

### Fase 2 — Camadas Visuais (Layers)
- [x] Separar controles de visibilidade/edição em 3 camadas:
  1. **Chão / Terreno** (pisos, água rasa/funda)
  2. **Estrutura / Props** (paredes, pilastras, móveis, portas)
  3. **Anotações do Mestre** (números de sala, armadilhas ocultas, marcadores)
- [x] Filtro rápido para ligar/desligar overlays táticos (cobertura, água, luz) e ver a arte limpa.

### Fase 3 — Exportação Pronta para VTT
- [x] **Exportação de Imagem (PNG/WebP):** Opção com ou sem grade, na resolução padrão de mesa virtual (`70px` ou `140px` por quadrado).
- [x] **JSON Tático / Segmentos de Parede:** Manter o `tacticalGrid` completo e adicionar segmentos de parede/porta para importação automática de colisão e linha de visão.

---

## 5. Regras de Estabilidade Técnica
1. Sempre gravar `dungeon_edition_ui.js` por inteiro em UTF-8 sem BOM (`[System.IO.File]::WriteAllText`), nunca anexar (`Add-Content`) para evitar código duplicado ou PowerShell misturado no JS.
2. Validar obrigatoriamente com `node --check dungeon_edition_ui.js` (`exit code: 0`) após qualquer edição.