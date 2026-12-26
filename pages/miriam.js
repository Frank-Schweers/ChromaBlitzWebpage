const adjacentSquares = (a, b) =>
  Math.abs(a % 5 - b % 5) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5)) === 1;

function canPick(board, picks, cell) {
  if (board[cell] || picks.length >= 3 || picks.includes(cell)) return false;
  return !picks.length || picks.some(other => adjacentSquares(other, cell));
}

// With 12 or fewer blanks, the tavern AI solves the rest of the game.
function miriamMove(board) {
  const endgame = board.filter(cell => !cell).length <= 12;
  const moves = new Map();
  let empty = 0;
  let best = [], ties = 0, bestWins = false;

  function consider(path, wins) {
    if (bestWins && !wins) return;
    if (wins === bestWins && path.length < best.length) return;
    if (wins !== bestWins || path.length > best.length) ties = 0;
    if (Math.random() < 1 / ++ties) {
      best = path;
      bestWins = wins;
    }
  }

  function visit(path, mask) {
    // Early turns count ordered paths. In the endgame each footprint counts once.
    if (endgame) moves.set(mask, path);
    else consider(path, false);
    if (path.length === 3) return;
    board.forEach((_, cell) => {
      if (canPick(board, path, cell)) visit([...path, cell], mask | (1 << cell));
    });
  }

  board.forEach((owner, cell) => {
    if (owner) return;
    empty |= 1 << cell;
    visit([cell], 1 << cell);
  });
  if (!endgame) return best;

  // Painting only removes squares, so all future moves are in the original set.
  const outcomes = new Map([[0, false]]);
  function canWin(remaining) {
    if (outcomes.has(remaining)) return outcomes.get(remaining);
    for (const mask of moves.keys()) {
      if ((remaining & mask) === mask && !canWin(remaining ^ mask)) {
        outcomes.set(remaining, true);
        return true;
      }
    }
    outcomes.set(remaining, false);
    return false;
  }

  for (const [mask, path] of moves) consider(path, !canWin(empty ^ mask));
  return best;
}

class MiriamGame extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="mg-board" role="group" aria-label="Five by five painting board">
        ${Array.from({length:25}, (_, i) => `<button data-cell="${i}"></button>`).join('')}
      </div>
      <div class="mg-panel">
        <span class="mg-label">Free practice</span>
        <h2>Last paint</h2>
        <p role="status"></p>
        <div class="mg-reward"></div>
        <button class="mg-action"></button>
        <button class="mg-reset">Restart</button>
      </div>
      <small>A tavern match costs 20 Gold in ChromaBlitz. Practice here is free. Rewards are previews only.</small>`;
    this.cells = [...this.querySelectorAll('[data-cell]')];
    this.action = this.querySelector('.mg-action');
    this.resetButton = this.querySelector('.mg-reset');
    this.action.onclick = () => {
      if (this.turn === 'ready') this.toss();
      else if (this.turn === 'you') this.paint();
      else if (this.turn === 'over') this.reset();
    };
    this.resetButton.onclick = () => this.reset();
    this.cells.forEach((el,i) => el.onclick = () => this.toggle(i));
    this.reset();
  }

  disconnectedCallback() { clearTimeout(this.timer); }

  reset() {
    clearTimeout(this.timer);
    this.board = Array(25).fill('');
    this.picks = [];
    this.turn = 'ready';
    this.querySelector('.mg-reward').replaceChildren();
    this.draw('Heads, Miriam starts. Tails, you start.');
  }

  toss() {
    if (Math.random() < .5) this.opponent('Heads! Miriam goes first.');
    else {
      this.turn = 'you';
      this.draw('Tails! Pick up to 3 squares.');
    }
  }

  toggle(i) {
    if (this.turn !== 'you') return;
    if (this.picks.includes(i)) {
      const rest = this.picks.filter(n => n !== i);
      if (rest.length === 2 && !adjacentSquares(...rest)) {
        this.draw('Deselect an end square first.');
        return;
      }
      this.picks = rest;
    } else if (canPick(this.board, this.picks, i)) this.picks.push(i);
    this.draw(this.picks.length ? 'Tap a selected square to undo.' : 'Pick up to 3 squares.');
  }

  paint() {
    if (!this.picks.length) return;
    for (const i of this.picks) this.board[i] = 'you';
    this.picks = [];
    if (this.board.every(Boolean)) this.finish(true);
    else this.opponent('Miriam’s turn…');
  }

  opponent(message) {
    this.turn = 'miriam';
    this.draw(message);
    this.timer = setTimeout(() => {
      for (const i of miriamMove(this.board)) this.board[i] = 'miriam';
      this.draw('Miriam is painting…');
      this.timer = setTimeout(() => {
        if (this.board.every(Boolean)) return this.finish(false);
        this.turn = 'you';
        this.draw('Your turn. Pick up to 3 squares.');
      }, 550);
    }, 750);
  }

  finish(won) {
    this.turn = 'over';
    this.draw(won ? 'You painted the last square. You win!' : 'Miriam painted the last square. She wins!');
    if (!won) return;
    const pool = relics.filter(r => r.id.startsWith('miriam_') && r.sources.includes('Stage start'));
    const gift = pool[Math.floor(Math.random() * pool.length)];
    if (gift) this.querySelector('.mg-reward').innerHTML =
      `<a href="#relics/${gift.id}"><img src="${gift.art}" alt="">${gift.name} ↗</a>`;
  }

  draw(message) {
    const playing = this.turn === 'you';
    this.cells.forEach((el,i) => {
      const owner = this.board[i];
      const selected = this.picks.includes(i);
      const state = owner || (selected ? 'selected' : '');
      if (el.dataset.state !== state) {
        el.dataset.state = state;
        el.innerHTML = state ? `<img alt="" src="assets/${owner === 'miriam' ? 'guests/miriam' : 'characters/greenzy'}.png">` : '';
      }
      el.disabled = !playing || (!selected && !canPick(this.board, this.picks, i));
      el.setAttribute('aria-pressed', selected);
      el.setAttribute('aria-label', `Row ${1+Math.floor(i/5)}, column ${1+i%5}, ${state || 'empty'}`);
    });
    this.querySelector('[role=status]').textContent = message;
    this.action.textContent = {ready:'Flip the coin',you:`Paint (${this.picks.length}/3)`,miriam:'Painting…',over:'Play again'}[this.turn];
    this.action.disabled = this.turn === 'miriam' || (playing && !this.picks.length);
    this.resetButton.hidden = !playing && this.turn !== 'miriam';
  }
}

customElements.define('miriam-game', MiriamGame);
