# 🌷 Jardim Interior

Uma aplicação pessoal para celebrar pequenas vitórias emocionais: autocontrolo, comunicação, limites e autoestima.
Cada conquista dá uma estrela e o jardim em pixel art vai crescendo.

- Funciona só no navegador: sem servidor, sem contas.
- Os dados ficam guardados no próprio dispositivo (`localStorage`).
- As estrelas nunca são retiradas. Não há sequências diárias nem penalizações.

## Como abrir

Abre o ficheiro `index.html` no navegador (com duplo clique). Não é preciso instalar nada.

No telemóvel, a forma mais simples é publicar a pasta num serviço de alojamento estático gratuito
(por exemplo GitHub Pages ou Netlify) e adicionar o site ao ecrã principal.

> Nota: os dados ficam no navegador e no dispositivo onde usas a app. Se limpares os dados do navegador, as estrelas perdem-se.
> Para te protegeres, usa **Conquistas → Guardar cópia** de vez em quando. Isso cria um ficheiro `jardim-interior-AAAA-MM-DD.json`
> que podes recuperar depois em **Recuperar cópia**, também noutro dispositivo.

## Estrutura

```
index.html        estrutura da página
css/styles.css    aspeto visual
js/data.js        sugestões, mensagens e elementos desbloqueáveis  ← o sítio mais fácil para mudar coisas
js/sprites.js     desenhos em pixel art (grelhas de texto)
js/storage.js     guardar e carregar dados (localStorage)
js/garden.js      desenho e animações do jardim (canvas 120x96)
js/app.js         interface: ecrã principal, formulário, histórico, coleção
```

## Como expandir

**Nova sugestão de conquista:** acrescenta uma linha a `suggestions` em `js/data.js`.

**Novo elemento no jardim:**
1. Desenha-o em `js/sprites.js`: cada letra é uma cor da paleta e `.` é transparente.
   ```js
   bird: { grid: [
     '.pp.',
     'pppB',
     '.pp.'
   ] },
   ```
2. Acrescenta-o a `unlockables` em `js/data.js`, com o custo em estrelas e a posição (`place`).
   A posição `[x, y]` é o ponto da base do desenho, num jardim de 120×96 pixels.
