import { CONFIG } from './config';

// Game state interface
interface Bird {
  x: number;
  y: number;
  velocity: number;
  width: number;
  height: number;
}

interface Pipe {
  x: number;
  topHeight: number;
  bottomY: number;
  width: number;
  passed: boolean;
}

interface GameState {
  bird: Bird;
  pipes: Pipe[];
  score: number;
  gameOver: boolean;
  lastPipeSpawn: number;
}

// Game state
let gameState: GameState = {
  bird: {
    x: CONFIG.BIRD.INITIAL_X,
    y: CONFIG.BIRD.INITIAL_Y,
    velocity: 0,
    width: CONFIG.BIRD.WIDTH,
    height: CONFIG.BIRD.HEIGHT
  },
  pipes: [],
  score: 0,
  gameOver: false,
  lastPipeSpawn: 0
};

// Canvas setup
const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
canvas.width = CONFIG.GAME.WIDTH;
canvas.height = CONFIG.GAME.HEIGHT;

// Update game state
function update(timestamp: number) {
  if (gameState.gameOver) return;

  // Bird physics
  gameState.bird.velocity += CONFIG.PHYSICS.GRAVITY;
  if (gameState.bird.velocity > CONFIG.PHYSICS.TERMINAL_VELOCITY) {
    gameState.bird.velocity = CONFIG.PHYSICS.TERMINAL_VELOCITY;
  }
  gameState.bird.y += gameState.bird.velocity;

  // Ground collision
  if (gameState.bird.y + gameState.bird.height > canvas.height - CONFIG.GAME.GROUND_HEIGHT) {
    gameState.bird.y = canvas.height - CONFIG.GAME.GROUND_HEIGHT - gameState.bird.height;
    gameState.gameOver = true;
  }

  // Ceiling collision
  if (gameState.bird.y < 0) {
    gameState.bird.y = 0;
    gameState.bird.velocity = 0;
  }

  // Pipe spawning
  if (timestamp - gameState.lastPipeSpawn > CONFIG.PIPES.SPAWN_INTERVAL) {
    const topHeight = Math.random() * (CONFIG.PIPES.MAX_HEIGHT - CONFIG.PIPES.MIN_HEIGHT) + CONFIG.PIPES.MIN_HEIGHT;
    const bottomY = topHeight + CONFIG.PIPES.GAP_HEIGHT;
    
    gameState.pipes.push({
      x: canvas.width,
      topHeight,
      bottomY,
      width: CONFIG.PIPES.WIDTH,
      passed: false
    });
    
    gameState.lastPipeSpawn = timestamp;
  }

  // Pipe movement and collision
  for (let i = gameState.pipes.length - 1; i >= 0; i--) {
    const pipe = gameState.pipes[i];
    pipe.x -= CONFIG.PIPES.SPEED;

    // Collision detection
    if (
      gameState.bird.x < pipe.x + pipe.width &&
      gameState.bird.x + gameState.bird.width > pipe.x &&
      (gameState.bird.y < pipe.topHeight || gameState.bird.y + gameState.bird.height > pipe.bottomY)
    ) {
      gameState.gameOver = true;
    }

    // Scoring
    if (!pipe.passed && pipe.x + pipe.width < gameState.bird.x) {
      pipe.passed = true;
      gameState.score++;
    }

    // Remove off-screen pipes
    if (pipe.x + pipe.width < 0) {
      gameState.pipes.splice(i, 1);
    }
  }
}

// Render game elements
function render() {
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw background
  ctx.fillStyle = CONFIG.GAME.BACKGROUND_COLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height - CONFIG.GAME.GROUND_HEIGHT);

  // Draw ground
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(0, canvas.height - CONFIG.GAME.GROUND_HEIGHT, canvas.width, CONFIG.GAME.GROUND_HEIGHT);

  // Draw bird
  ctx.fillStyle = '#FF0000';
  ctx.fillRect(gameState.bird.x, gameState.bird.y, gameState.bird.width, gameState.bird.height);

  // Draw pipes
  ctx.fillStyle = '#008000';
  for (const pipe of gameState.pipes) {
    // Top pipe
    ctx.fillRect(pipe.x, 0, pipe.width, pipe.topHeight);
    // Bottom pipe
    ctx.fillRect(pipe.x, pipe.bottomY, pipe.width, canvas.height - pipe.bottomY - CONFIG.GAME.GROUND_HEIGHT);
  }

  // Draw score
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '30px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(`Score: ${gameState.score}`, canvas.width / 2, 50);

  // Draw game over
  if (gameState.gameOver) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '40px Arial';
    ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2);
    ctx.font = '20px Arial';
    ctx.fillText('Press space to restart', canvas.width / 2, canvas.height / 2 + 50);
  }
}

// Game loop setup
function gameLoop(timestamp: number) {
  update(timestamp);
  render();
  requestAnimationFrame(gameLoop);
}

// Reset game state
function resetGame() {
  gameState = {
    bird: {
      x: CONFIG.BIRD.INITIAL_X,
      y: CONFIG.BIRD.INITIAL_Y,
      velocity: 0,
      width: CONFIG.BIRD.WIDTH,
      height: CONFIG.BIRD.HEIGHT
    },
    pipes: [],
    score: 0,
    gameOver: false,
    lastPipeSpawn: 0
  };
}

// Keyboard input
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    if (gameState.gameOver) {
      resetGame();
    } else {
      gameState.bird.velocity = CONFIG.PHYSICS.JUMP_FORCE;
    }
  }
});

// Start the game
gameLoop(0);