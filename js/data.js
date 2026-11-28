/* ==========================================================
   Jardim Interior — dados da aplicação
   Para expandir: acrescenta sugestões, mensagens ou novos
   elementos desbloqueáveis aqui (os desenhos estão em sprites.js).
   ========================================================== */

window.APP_DATA = {
  /* Categorias das conquistas (cor da etiqueta no histórico) */
  categories: {
    autocontrolo: { label: 'Autocontrolo', color: '#d6eedb', ink: '#4f8a60' },
    comunicacao:  { label: 'Comunicação',  color: '#fcdde6', ink: '#c0607f' },
    limites:      { label: 'Limites',      color: '#e9e0f7', ink: '#7f63b8' },
    autoestima:   { label: 'Autoestima',   color: '#fdecc8', ink: '#b38431' },
    crescimento:  { label: 'Crescimento',  color: '#dcf0f4', ink: '#4f8e9e' }
  },

  /* Sugestões rápidas no formulário */
  suggestions: [
    { title: 'Consegui controlar uma reação impulsiva', category: 'autocontrolo' },
    { title: 'Fiz uma pausa antes de responder', category: 'autocontrolo' },
    { title: 'Expressei o que sentia calmamente', category: 'comunicacao' },
    { title: 'Pedi o que precisava', category: 'comunicacao' },
    { title: 'Defendi a minha opinião com respeito', category: 'comunicacao' },
    { title: 'Consegui estabelecer um limite', category: 'limites' },
    { title: 'Disse não sem me justificar demasiado', category: 'limites' },
    { title: 'Não procurei aprovação dos outros', category: 'autoestima' },
    { title: 'Reconheci um erro sem me culpar excessivamente', category: 'autoestima' },
    { title: 'Tratei-me com gentileza', category: 'autoestima' },
    { title: 'Não fiquei a remoer uma situação', category: 'autocontrolo' }
  ],

  /* Mensagens do ecrã principal (nunca de culpa, sempre de crescimento) */
  messages: [
    'Crescer não é ser perfeita. É continuar a cuidar de ti.',
    'Cada pequena vitória é uma semente.',
    'O teu jardim cresce ao teu ritmo — e está tudo bem.',
    'Os teus limites também são uma forma de amor-próprio.',
    'Dizer o que sentes, com calma, é coragem.',
    'A tua voz importa.',
    'Errar faz parte de aprender. E tu estás a aprender.',
    'Não há dias perdidos, há estações diferentes.',
    'Sê gentil contigo, como serias com uma flor nova.',
    'Não precisas de provar nada a ninguém para teres valor.',
    'Reparar em ti já é um passo bonito.',
    'Até as árvores mais altas começaram por uma semente.'
  ],

  welcomeMessage: 'Bem-vinda ao teu jardim. Cada conquista faz nascer algo novo. 🌱',

  /* Mensagens depois de guardar uma estrela */
  celebrateMessages: [
    'Que bonito. Isto é crescimento. 🌱',
    'Mais uma estrela no teu céu. ✦',
    'Reparaste em ti — isso já é muito.',
    'Orgulha-te deste momento.',
    'Pequenos passos, grandes raízes.',
    'O teu jardim agradece. 🌷'
  ],

  /*
   * Elementos desbloqueáveis, por ordem de custo (estrelas acumuladas).
   *  - sprite: nome do desenho em sprites.js
   *  - place:  posições [x, y] no jardim (120x96), ponto = base do desenho.
   *            Um terceiro valor opcional troca o desenho nessa posição.
   *  - layer:  'ground' para coisas planas (lago, caminho), desenhadas primeiro
   *  - effect: animações especiais (borboletas, pirilampos, arco-íris)
   */
  unlockables: [
    { id: 'tulipa', cost: 1, name: 'Primeira tulipa', sprite: 'tulip',
      text: 'A primeira semente floresceu. Tudo começa assim.',
      place: [[56, 83]] },
    { id: 'margaridas', cost: 2, name: 'Margaridas', sprite: 'daisy',
      text: 'Pequenas e luminosas, como cada passo teu.',
      place: [[15, 79], [20, 83], [11, 85]] },
    { id: 'arbusto', cost: 3, name: 'Arbusto', sprite: 'bush',
      text: 'Raízes firmes crescem devagar.',
      place: [[104, 68]] },
    { id: 'lavanda', cost: 5, name: 'Lavanda', sprite: 'lavender',
      text: 'Um perfume de calma para os teus dias.',
      place: [[104, 86], [109, 88], [98, 90]] },
    { id: 'caminho', cost: 7, name: 'Caminho de pedras', sprite: 'stone', layer: 'ground',
      text: 'Cada pedra é um passo que já deste.',
      place: [[83, 50], [80, 54], [76, 58], [73, 62], [70, 67], [68, 72], [66, 77], [65, 83], [64, 89], [63, 95]] },
    { id: 'macieira', cost: 9, name: 'Macieira', sprite: 'tree',
      text: 'O que cuidas com paciência acaba por dar fruto.',
      place: [[107, 52]] },
    { id: 'borboletas', cost: 12, name: 'Borboletas', effect: 'butterflies', icon: 'butterflyIcon',
      text: 'A leveza também se aprende.' },
    { id: 'lago', cost: 15, name: 'Lago sereno', sprite: 'pond', layer: 'ground',
      text: 'Águas calmas refletem um coração em paz.',
      place: [[38, 74]] },
    { id: 'cogumelos', cost: 18, name: 'Cogumelos', sprite: 'mushroom',
      text: 'Coisas bonitas nascem nos cantinhos mais discretos.',
      place: [[21, 68], [25, 70], [115, 75]] },
    { id: 'roseira', cost: 21, name: 'Roseira', sprite: 'rosebush',
      text: 'Beleza com limites — as rosas também têm espinhos.',
      place: [[92, 79]] },
    { id: 'casinha', cost: 25, name: 'Casinha', sprite: 'cottage',
      text: 'Um lugar seguro dentro de ti.',
      place: [[84, 47]] },
    { id: 'cerca', cost: 29, name: 'Cerca de madeira', sprite: 'fence',
      text: 'Limites bonitos protegem o que é teu.',
      place: [[60, 52]] },
    { id: 'girassois', cost: 33, name: 'Girassóis', sprite: 'sunflower',
      text: 'Viras-te para a luz, mesmo nos dias nublados.',
      place: [[112, 63], [117, 66]] },
    { id: 'cerejeira', cost: 38, name: 'Cerejeira em flor', sprite: 'blossomTree',
      text: 'Florescer leva o tempo que precisa.',
      place: [[38, 50]] },
    { id: 'banco', cost: 43, name: 'Banco do jardim', sprite: 'bench',
      text: 'Um lugar para descansar e sentir orgulho do caminho.',
      place: [[50, 62]] },
    { id: 'lanternas', cost: 48, name: 'Lanternas', sprite: 'lantern',
      text: 'Pequenas luzes para os momentos mais escuros.',
      place: [[93, 57], [51, 77]] },
    { id: 'nenufares', cost: 54, name: 'Nenúfares', sprite: 'lilypad', layer: 'ground',
      text: 'Flutuar com calma sobre as emoções.',
      place: [[34, 71], [43, 73]] },
    { id: 'pinheiro', cost: 60, name: 'Pinheiro', sprite: 'pine',
      text: 'Sempre verde, em todas as estações.',
      place: [[11, 52]] },
    { id: 'casaCogumelo', cost: 67, name: 'Casa-cogumelo', sprite: 'mushroomHouse',
      text: 'Um cantinho mágico, só teu.',
      place: [[22, 60]] },
    { id: 'pirilampos', cost: 75, name: 'Pirilampos', effect: 'fireflies', icon: 'firefly',
      text: 'A tua luz própria brilha cada vez mais.' },
    { id: 'arcoiris', cost: 85, name: 'Arco-íris', effect: 'rainbow', icon: 'rainbow',
      text: 'Depois da chuva, há sempre cor.' },
    { id: 'jardimEncantado', cost: 100, name: 'Jardim encantado', sprite: 'tulipLilac',
      text: 'A partir de agora, nasce uma flor silvestre a cada 5 estrelas.',
      place: [[45, 90, 'tulipLilac'], [74, 92, 'tulipYellow'], [82, 86, 'smallFlower'], [24, 93, 'daisy'], [90, 94, 'tulip']] }
  ],

  /* Depois do último elemento, continuam a nascer flores silvestres */
  bonus: {
    after: 100,
    every: 5,
    max: 60,
    sprites: ['tulip', 'tulipLilac', 'tulipYellow', 'daisy', 'smallFlower', 'smallFlowerBlue']
  }
};
