export const CONFIG = {
  // Game physics
  PHYSICS: {
    GRAVITY: 0.5,
    JUMP_FORCE: -10,
    TERMINAL_VELOCITY: 10,
  },
  
  // Bird properties
  BIRD: {
    WIDTH: 40,
    HEIGHT: 30,
    INITIAL_X: 100,
    INITIAL_Y: 200,
  },
  
  // Pipe properties
  PIPES: {
    WIDTH: 80,
    GAP_HEIGHT: 150,
    SPEED: 5,
    SPAWN_INTERVAL: 1500, // milliseconds
    MIN_HEIGHT: 50,
    MAX_HEIGHT: 300,
  },
  
  // Game settings
  GAME: {
    WIDTH: 800,
    HEIGHT: 600,
    BACKGROUND_COLOR: '#87CEEB',
    GROUND_HEIGHT: 100,
  },
};