const dungeonSize = 5;
const player = { x: 0, y: 0, hp: 100, level: 1, exp: 0 };
const dungeon = [];
let bossDefeated = false;

function generateDungeon() {
  for (let y = 0; y < dungeonSize; y++) {
    for (let x = 0; x < dungeonSize; x++) {
      const monsterHere = Math.random() < 0.3 && !(x === 0 && y === 0);
      dungeon.push({ x, y, monster: monsterHere, boss: false });
    }
  }
  dungeon.find(c => c.x === dungeonSize - 1 && c.y === dungeonSize - 1).boss = true;
}

function drawDungeon() {
  const container = document.getElementById('dungeon');
  container.innerHTML = '';
  for (const cell of dungeon) {
    const div = document.createElement('div');
    div.classList.add('cell');
    if (player.x === cell.x && player.y === cell.y) {
      div.classList.add('player');
    } else if (cell.boss) {
      div.classList.add('boss');
    } else if (cell.monster) {
      div.classList.add('monster');
    }
    container.appendChild(div);
  }
}

function move(dir) {
  if (bossDefeated) return;
  const dx = { up: 0, down: 0, left: -1, right: 1 };
  const dy = { up: -1, down: 1, left: 0, right: 0 };
  const nx = player.x + dx[dir];
  const ny = player.y + dy[dir];

  if (nx >= 0 && nx < dungeonSize && ny >= 0 && ny < dungeonSize) {
    player.x = nx;
    player.y = ny;
    handleCell();
  }

  drawDungeon();
}

function handleCell() {
  const cell = dungeon.find(c => c.x === player.x && c.y === player.y);
  if (cell.boss) {
    showMonster("boss.png");
    log("ボスが現れた！");
    startQuiz(bossQuestions, true);
  } else if (cell.monster) {
    showMonster("monster1.png");
    log("モンスターが現れた！");
    startQuiz(easyQuestions, false);
  } else {
    document.getElementById("monster-area").innerHTML = "";
  }
}

function showMonster(img) {
  document.getElementById("monster-area").innerHTML = `<img src="${img}" alt="Monster">`;
}

function startQuiz(quizSet, isBoss) {
  const q = quizSet[Math.floor(Math.random() * quizSet.length)];
  const userAnswer = prompt(q.q);
  if (userAnswer === q.a) {
    log("せいかい！ こうげき！");
    if (isBoss) {
      log("ボスをたおした！クリア！");
      bossDefeated = true;
    } else {
      const cell = dungeon.find(c => c.x === player.x && c.y === player.y);
      cell.monster = false;
      player.exp += 10;
      if (player.exp >= player.level * 20) {
        player.level += 1;
        player.exp = 0;
        log("レベルアップ！");
      }
    }
  } else {
    log("まちがえた… ダメージ！");
    player.hp -= isBoss ? 30 : 20;
    if (player.hp <= 0) {
      log("ゲームオーバー！");
      bossDefeated = true;
    }
  }
  updateStats();
}

function updateStats() {
  document.getElementById("hp").textContent = player.hp;
  document.getElementById("level").textContent = player.level;
  document.getElementById("exp").textContent = player.exp;
}

function log(text) {
  const logDiv = document.getElementById("log");
  logDiv.innerHTML += text + "<br>";
  logDiv.scrollTop = logDiv.scrollHeight;
}

// 初期化
generateDungeon();
drawDungeon();
updateStats();