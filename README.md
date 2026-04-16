# Flappy Bird Clone

A simple Flappy Bird clone implemented in TypeScript using HTML5 Canvas.

## Features

- Classic Flappy Bird gameplay mechanics
- Physics-based movement
- Score tracking
- Collision detection
- Game over and restart functionality

## Project Structure

```
├── src/
│   ├── config.ts       # Game configuration and physics parameters
│   └── index.ts        # Main game logic
├── index.html          # HTML entry point
├── package.json        # Project dependencies
└── tsconfig.json       # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js installed on your machine
- npm (Node Package Manager)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd flappy-bird-clone
```

2. Install dependencies:

```bash
npm install
```

3. Build the project:

```bash
npm run build
```

4. Open `index.html` in your browser to play the game.

## How to Play

- Press the **Space** key to make the bird jump
- Navigate through the pipes without colliding
- Try to achieve the highest score possible
- Press **Space** again after game over to restart

## Physics Tuning Process

The game physics can be adjusted by modifying the parameters in `src/config.ts`:

### Physics Parameters

| Parameter | Description | Default Value | Tuning Notes |
|-----------|-------------|---------------|--------------|
| GRAVITY | Downward acceleration | 0.5 | Higher values make the bird fall faster |
| JUMP_FORCE | Upward force on jump | -10 | More negative values make the bird jump higher |
| TERMINAL_VELOCITY | Maximum falling speed | 10 | Limits how fast the bird can fall |

### Game Balance

- **Easy Mode**: Decrease GRAVITY (0.3-0.4) and increase JUMP_FORCE (-12 to -14)
- **Normal Mode**: Default values
- **Hard Mode**: Increase GRAVITY (0.6-0.7) and decrease JUMP_FORCE (-8 to -9)

### Pipe Configuration

| Parameter | Description | Default Value | Tuning Notes |
|-----------|-------------|---------------|--------------|
| GAP_HEIGHT | Vertical space between pipes | 150 | Smaller values increase difficulty |
| SPEED | Horizontal pipe movement | 5 | Higher values make the game faster |
| SPAWN_INTERVAL | Time between pipe spawns | 1500ms | Shorter intervals increase difficulty |

## AI Prompts Documentation

This section documents the AI prompts used during development:

### 1. Initial Game Setup

```
Create a Flappy Bird clone using TypeScript and HTML5 Canvas. Include:
- Bird physics with gravity and jump mechanics
- Pipe generation and collision detection
- Score tracking
- Game over and restart functionality
- Configurable parameters
```

### 2. Physics Tuning

```
Suggest optimal physics parameters for a Flappy Bird clone, including:
- Gravity value
- Jump force
- Terminal velocity
- Pipe gap size
- Pipe speed
- Pipe spawn interval
Provide a range of values for different difficulty levels.
```

### 3. Code Structure

```
Refactor the Flappy Bird code to use a more modular structure with separate configuration file and main game logic.
```

## Code Documentation

### config.ts

Contains all game configuration parameters, including physics settings, bird properties, pipe properties, and game settings.

### index.ts

Main game logic including:
- Game state management
- Physics updates
- Collision detection
- Rendering
- User input handling

## Contributing

Feel free to fork the repository and submit pull requests with improvements or new features.

## License

ISC
