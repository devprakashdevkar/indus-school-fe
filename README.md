# Indus School FE Task

A Vite React application with Redux Toolkit and Redux Saga setup.

## Project Structure

```
src/
├── store/              # Redux store configuration
│   ├── store.js        # Main store setup
│   ├── reducermanager.js
│   └── sagamanager.js
├── services/           # API service files
│   ├── AppDataService.js
│   ├── HomeDataService.js  # Reference service example
│   └── utils/
│       └── dataservice/
│           └── DataService.jsx
├── routes/            # Route configuration
│   ├── index.jsx
│   ├── Routes.jsx
│   ├── RoutesSlice.js
│   ├── authProtected.jsx
│   └── constant.jsx
├── pages/             # Page components
│   ├── MainApp.jsx
│   └── MainAppSlice.js
└── components/        # Reusable components
```

## Reference Examples

### Service (HomeDataService.js)
Shows how to create a data service that extends AppDataService.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

