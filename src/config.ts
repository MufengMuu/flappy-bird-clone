/**
 * Game configuration object containing all adjustable parameters
 */
export const CONFIG = {
  /**
   * Physics parameters for the game
   */
  PHYSICS: {
    GRAVITY: 0.5,          // Downward acceleration (higher = faster fall)
    JUMP_FORCE: -10,        // Upward force on jump (more negative = higher jump)
    TERMINAL_VELOCITY: 10,  // Maximum falling speed
  },
  
  /**
   * Bird properties
   */
  BIRD: {
    WIDTH: 40,              // Width of the bird in pixels
    HEIGHT: 30,             // Height of the bird in pixels
    INITIAL_X: 100,         // Starting horizontal position
    INITIAL_Y: 200,         // Starting vertical position
  },
  
  /**
   * Pipe obstacle properties
   */
  PIPES: {
    WIDTH: 80,              // Width of each pipe in pixels
    GAP_HEIGHT: 150,        // Vertical space between top and bottom pipes
    SPEED: 5,               // Horizontal speed of pipes
    SPAWN_INTERVAL: 1500,    // Time between pipe spawns (milliseconds)
    MIN_HEIGHT: 50,         // Minimum height of top pipe
    MAX_HEIGHT: 300,         // Maximum height of top pipe
  },
  
  /**
   * General game settings
   */
  GAME: {
    WIDTH: 800,             // Game canvas width in pixels
    HEIGHT: 600,            // Game canvas height in pixels
    BACKGROUND_COLOR: '#87CEEB', // Sky background color
    GROUND_HEIGHT: 100,     // Height of the ground in pixels
  },
};