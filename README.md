# Maze Runner

A maze game built with React Native and Expo.

## Download

Get the latest APK directly.

1. Go to the [Releases](https://github.com/darkm4tter07/Maze-Runner/releases/download/v1.1.0/MazeRunner.apk) page
2. Download `maze-runner.apk` from the latest release
3. Open the file on your Android device
4. Allow installation from unknown sources if prompted
5. Install and play

> ios users — use [Expo Go](https://apps.apple.com/app/expo-go/id982107779) and scan the QR code from the releases page instead.

## What it is

Maze Runner generates random mazes using a recursive backtracking algorithm. Navigate from the green start to the yellow exit using the D-pad controls. Each maze is unique — no two are the same.

## Features

- 4 difficulty levels — Easy, Medium, Hard, and Nightmare
- Nightmare mode has fog of war — only nearby cells are visible
- Rift Mode adds random teleportation portals to the walls
- 3 visual themes — Dark, Neon, and Blood
- Comet trail follows the player through the maze
- Timer starts on first move, tracks milliseconds
- Personal best scores saved per difficulty
- Sound effects and haptic feedback
- Works on Android and iPad

## Built with

- React Native + Expo
- Expo Router for navigation
- NativeWind for styling
- AsyncStorage for saving scores and settings
- EAS Build for production APK

## Run it locally
```bash
git clone https://github.com/darkm4tter07/maze-runner
cd maze-runner
npm install
npx expo start
```

Scan the QR code with Expo Go on your phone.

## Build APK
```bash
eas build -p android --profile production
```

## How the maze works

The maze is generated using the recursive backtracker algorithm — starts with a grid of walls, then carves paths by randomly visiting unvisited cells. The result is a perfect maze with exactly one solution path between any two points.

## Screenshots

<p align="center">
  <img src="https://github.com/user-attachments/assets/f95b0b92-5a04-4b68-b7bd-72b7db43390f" width="30%" />
  &nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/34c79a93-fb48-4718-a65a-d798a233ce76" width="30%" />
  &nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/42af0be9-9bb0-400b-a727-68a1b37559de" width="30%" />
</p>
