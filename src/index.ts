import { CONFIG } from './config';

/**
 * Bird interface representing the bird's properties and state
 */
interface Bird {
  x: number;        // Horizontal position
  y: number;        // Vertical position
  velocity: number; // Current velocity
  width: number;    // Width of the bird
  height: number;   // Height of the bird
}

/**
 * Pipe interface representing a single pipe obstacle
 */
interface Pipe {
  x: number;        // Horizontal position
  topHeight: number; // Height of the top pipe
  bottomY: number;  // Y-position of the bottom pipe
  width: number;    // Width of the pipe
  passed: boolean;  // Whether the bird has passed this pipe
}

/**
 * GameState interface representing the entire game state
 */
interface GameState {
  bird: Bird;           // Bird object
  pipes: Pipe[];        // Array of pipe objects
  score: number;        // Current score
  gameOver: boolean;    // Game over status
  lastPipeSpawn: number; // Timestamp of last pipe spawn
}

/**
 * Game state object
 */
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

/**
 * Updates the game state
 * @param timestamp Current timestamp from requestAnimationFrame
 */
function update(timestamp: number) {
  if (gameState.gameOver) return;

  // Apply gravity to bird
  gameState.bird.velocity += CONFIG.PHYSICS.GRAVITY;
  
  // Limit terminal velocity
  if (gameState.bird.velocity > CONFIG.PHYSICS.TERMINAL_VELOCITY) {
    gameState.bird.velocity = CONFIG.PHYSICS.TERMINAL_VELOCITY;
  }
  
  // Update bird position based on velocity
  gameState.bird.y += gameState.bird.velocity;

  // Check ground collision
  if (gameState.bird.y + gameState.bird.height > canvas.height - CONFIG.GAME.GROUND_HEIGHT) {
    gameState.bird.y = canvas.height - CONFIG.GAME.GROUND_HEIGHT - gameState.bird.height;
    gameState.gameOver = true;
  }

  // Check ceiling collision
  if (gameState.bird.y < 0) {
    gameState.bird.y = 0;
    gameState.bird.velocity = 0;
  }

  // Spawn new pipes at regular intervals
  if (timestamp - gameState.lastPipeSpawn > CONFIG.PIPES.SPAWN_INTERVAL) {
    // Calculate random pipe height within bounds
    const topHeight = Math.random() * (CONFIG.PIPES.MAX_HEIGHT - CONFIG.PIPES.MIN_HEIGHT) + CONFIG.PIPES.MIN_HEIGHT;
    const bottomY = topHeight + CONFIG.PIPES.GAP_HEIGHT;
    
    // Add new pipe to array
    gameState.pipes.push({
      x: canvas.width,
      topHeight,
      bottomY,
      width: CONFIG.PIPES.WIDTH,
      passed: false
    });
    
    // Update last pipe spawn time
    gameState.lastPipeSpawn = timestamp;
  }

  // Process each pipe
  for (let i = gameState.pipes.length - 1; i >= 0; i--) {
    const pipe = gameState.pipes[i];
    
    // Move pipe to the left
    pipe.x -= CONFIG.PIPES.SPEED;

    // Check for collision with bird
    if (
      gameState.bird.x < pipe.x + pipe.width &&
      gameState.bird.x + gameState.bird.width > pipe.x &&
      (gameState.bird.y < pipe.topHeight || gameState.bird.y + gameState.bird.height > pipe.bottomY)
    ) {
      gameState.gameOver = true;
    }

    // Check if bird has passed the pipe
    if (!pipe.passed && pipe.x + pipe.width < gameState.bird.x) {
      pipe.passed = true;
      gameState.score++;
    }

    // Remove pipes that have gone off screen
    if (pipe.x + pipe.width < 0) {
      gameState.pipes.splice(i, 1);
    }
  }
}

/**
 * Renders all game elements to the canvas
 */
function render() {
  // Clear the entire canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw sky background
  ctx.fillStyle = CONFIG.GAME.BACKGROUND_COLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height - CONFIG.GAME.GROUND_HEIGHT);

  // Draw ground
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(0, canvas.height - CONFIG.GAME.GROUND_HEIGHT, canvas.width, CONFIG.GAME.GROUND_HEIGHT);

  // Draw bird as a red rectangle
  ctx.fillStyle = '#FF0000';
  ctx.fillRect(gameState.bird.x, gameState.bird.y, gameState.bird.width, gameState.bird.height);

  // Draw pipes
  ctx.fillStyle = '#008000';
  for (const pipe of gameState.pipes) {
    // Draw top pipe
    ctx.fillRect(pipe.x, 0, pipe.width, pipe.topHeight);
    // Draw bottom pipe
    ctx.fillRect(pipe.x, pipe.bottomY, pipe.width, canvas.height - pipe.bottomY - CONFIG.GAME.GROUND_HEIGHT);
  }

  // Draw score
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '30px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(`Score: ${gameState.score}`, canvas.width / 2, 50);

  // Draw game over screen if game is over
  if (gameState.gameOver) {
    // Semi-transparent overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Game over text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '40px Arial';
    ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2);
    
    // Restart instructions
    ctx.font = '20px Arial';
    ctx.fillText('Press space to restart', canvas.width / 2, canvas.height / 2 + 50);
  }
}

/**
 * Main game loop
 * @param timestamp Current timestamp from requestAnimationFrame
 */
function gameLoop(timestamp: number) {
  update(timestamp);  // Update game state
  render();          // Render game elements
  requestAnimationFrame(gameLoop); // Request next frame
}

/**
 * Resets the game to initial state
 */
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

// Handle keyboard input
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    if (gameState.gameOver) {
      // Restart game if space is pressed when game is over
      resetGame();
    } else {
      // Make bird jump if space is pressed during game
      gameState.bird.velocity = CONFIG.PHYSICS.JUMP_FORCE;
    }
  }
});

// Start the game loop
gameLoop(0);