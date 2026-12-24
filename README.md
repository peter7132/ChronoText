# ChronoText

A customizable word clock that displays time through illuminated letters instead of traditional clock hands.

Built with React and TypeScript, ChronoText combines minimalist design, real-time updates, and customizable preferences.

## Live Demo

[Try ChronoText](https://peter7132.github.io/ChronoText/)

## Preview

![ChronoText preview](docs/preview.png)

## Features

- Real-time word clock in Spanish.
- Natural and direct time expression formats.
- Four minute indicators for additional precision.
- Optional digital clock.
- Customizable illumination color and brightness.
- Persistent preferences using localStorage.
- Fullscreen mode.
- Responsive design for desktop, tablet, and mobile devices.

## Tech Stack

- React
- TypeScript
- Vite
- CSS Grid
- Vitest
- ESLint
- GitHub Actions
- GitHub Pages

## Architecture

The project separates clock logic, presentation, state management, and data validation.

```text
src/
├── components/    # User interface components
├── core/          # Clock engine and validation
├── hooks/         # State and browser integrations
└── types/         # TypeScript models
```

## Getting Started

### Install dependencies

```bash
npm ci
```

### Start development server

```bash
npm run dev
```

### Run unit tests

```bash
npm run test:run
```

### Run lint

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

## Testing

The project includes 73 unit tests covering clock calculations, time expressions, letter mapping, and settings validation.

## CI/CD

GitHub Actions automates dependency installation, linting, testing, building, and deployment to GitHub Pages.

## Roadmap

- [x] Web-based word clock
- [x] Customizable appearance
- [x] Persistent preferences
- [x] Responsive design
- [x] Automated testing
- [ ] Android live wallpaper
- [ ] Physical word clock powered by ESP32

## Author

Developed by Pedro Luengo Vásquez.

[LinkedIn](https://www.linkedin.com/in/pedro-luengo-vasquez/)