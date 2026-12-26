// Coordinates use the game's bottom-left origin. Each layer is one action.
const patternExamples = (() => {
  const block = (x, y, w, h = w) => Array.from({length: w*h},
    (_, i) => [x + i%w, y + Math.floor(i/w)]);
  const cells = (...pairs) => pairs.map(n => [Math.floor(n/10), n%10]);
  const paint = (points, mark = '') => ({points, mark});
  const board = (steps, options = {}) => ({width: 5, height: 5, steps, ...options});
  const square = board([paint(block(1, 1, 3))]);
  const shapira = {...square, note: 'Example with Square Splash from your draw pile.'};
  const cross = cells(21, 12, 22, 32, 23);
  const junctions = cells(2, 42, 22);
  const stolen = cells(0, 10, 31, 40);
  const targets = cells(0, 20, 40, 12, 22, 32, 4, 24, 44);
  const trashTargets = cells(0, 11, 30, 43, 24);
  const wide = {width: 7};
  const tall = {width: 7, height: 9};
  return {
    hopper: [
      board([paint(block(3, 5, 4))], tall),
      board([paint(block(3, 5, 4)), paint(block(0, 0, 4))], tall)
    ],
    vanditfly: [
      board([paint(cells(2,13,24)), paint(cells(0,11,22,33,44)), paint(cells(20,31,42))]),
      board([paint(cells(2,11,20)), paint(cells(4,13,22,31,40)), paint(cells(24,33,42))]),
      square
    ],
    sepirot: [
      board([paint(block(0,2,5,1))], {enemy: junctions}),
      board([paint([...block(0,0,1,5), ...block(4,0,1,5)])], {enemy: junctions}),
      board([paint(cells(32,42,43,44))], {enemy: block(2,0,1,5), player: cells(32,42,43,44,2)})
    ],
    spidey: [
      board([paint(block(2,1,3))], wide),
      board([paint(block(1,1,2)), paint(block(4,2,2))], wide),
      board([paint(block(0,2,7,1))], wide)
    ],
    bilby: [board([paint(stolen), paint([[0,0]], 'F'), paint(block(2,2,2,3))],
      {player: stolen, note: 'F = Fixed'})],
    hallucyshroom: [
      board([paint(cells(0,20,30,11,21,41,2,22,32,13,33,43,4,14,44))]),
      board([paint(cells(0,11,20,32,40)), paint(block(1,2,3))],
        {player: [...block(0,0,5,2), [3,2]]})
    ],
    grandmastar: [
      board(cells(0,32,50,3,53).map(([x,y]) => paint(block(x,y,2))), wide),
      board([paint(cells(20,11,21,31,12,22,32,23), '1')]),
      board(targets.map((point,i) => paint([point], i%2 ? '' : 'S')),
        {player: targets, note: 'S = Spread'})
    ],
    gemquartet: [
      board([paint(cross), paint(cross, 'S')], {note: 'S = Spread'}),
      board([paint([[2,2]], '1'), paint(cross, '1')], {enemy: [[2,2]]}),
      board([paint(cells(0,40,22,4,44))]),
      board([paint(block(1,1,2))])
    ],
    stonertrio: [board([paint(cells(0,11,22,33,44,40,31,13,4), '1')])],
    trashmania: [
      board([paint(block(0,2,5,1)), paint(trashTargets)], {player: trashTargets}),
      {card: 'CrumpledPaper', count: 3},
      {card: 'PlasticBag', count: 1},
      board([paint(block(1,2,3,1))], {note: 'Example with one Trash card.'})
    ],
    shapira: [shapira],
    shapiracitrinaquartet: [
      shapira,
      board([paint(block(2,1,2))], {width: 6}),
      board([paint(block(0,2,6,1))], {width: 6})
    ]
  };
})();

function renderPatternExample(example) {
  if (example.card) {
    const card = gameCards.find(item => item.id === example.card);
    return `<img src="${card.art}" width="80" alt="">${card.name} ×${example.count}`;
  }
  const {width, height, steps, enemy = [], player = [], note} = example;
  const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = 2 + steps.length * .55;
  function layer(points, fill, mark = '') {
    return points.map(([x,y]) => `<g transform="translate(${x*30} ${(height-1-y)*30})">
      <rect x="2" y="2" width="26" height="26" fill="${fill}"/>
      ${mark ? `<text x="15" y="21" text-anchor="middle" font-family="sans-serif" font-weight="bold" fill="white">${mark}</text>` : ''}
    </g>`).join('');
  }
  const grid = Array.from({length: width*height}, (_, i) => [i%width, Math.floor(i/width)]);
  const actions = steps.map(({points, mark}, i) => {
    const start = (.65 + i*.55) / duration;
    return `<g>${animate ? `<animate attributeName="opacity" calcMode="discrete" values="0;1;1"
      keyTimes="0;${start};1" dur="${duration}s" repeatCount="indefinite"/>` : ''}
      ${layer(points, '#ef3347', mark)}</g>`;
  }).join('');
  return `<svg aria-hidden="true" width="${width*30}" viewBox="0 0 ${width*30} ${height*30}"
    style="display:block;max-width:100%;background:black">
    ${layer(grid, '#cfd5d9')}${layer(player, '#4198ea')}${layer(enemy, '#ef3347')}${actions}
    </svg>${note ? `<small>${note}</small>` : ''}`;
}
