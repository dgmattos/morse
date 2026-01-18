# React Native Morse Code Trainer

This is a React Native application for learning and practicing Morse code patterns.

## Features
- Reference screen with all Morse code patterns (A-Z, 0-9)
- Interactive training screen where users practice by tapping patterns
- TypeScript for better type safety
- Navigation between screens with tab navigation
- Visual and tactile feedback (vibration)
- Score tracking and accuracy calculation

## Project Status
- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Customize the Project
- [x] Install Required Extensions (N/A - no specific extensions needed)
- [x] Compile the Project
- [x] Create and Run Task (Using npm scripts)
- [x] Launch the Project
- [x] Ensure Documentation is Complete

## Development Guidelines
- Use React Native with TypeScript
- Implement touch-based Morse code pattern input
- Include visual and tactile feedback for training
- Organize code with proper component structure
- Use Expo for development and build process

## How to Run
1. Install dependencies: `npm install --legacy-peer-deps`
2. Start development server: `npm start`
3. Use Expo Go app to scan QR code and run on device
4. Or press 'w' to run in web browser

## Architecture
- **App.tsx**: Main app component with tab navigation
- **data/morseData.ts**: Morse code data and utility functions
- **screens/ReferenceScreen.tsx**: Displays all Morse codes in a grid
- **screens/TrainingScreen.tsx**: Interactive training with tap input
- Uses React Navigation for tab-based navigation
- Implements touch duration detection (short = dot, long = dash)
- Includes scoring system and visual feedback