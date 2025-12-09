# Sorting Visualizer

A modern, fully-responsive, production-grade **Sorting Algorithm Visualizer** built with **Vite**, **React**, and **Bootstrap**.  
The application animates popular sorting algorithms, displays their time/space complexities, and provides formatted code samples in **C, C++, Java, Python, and JavaScript**.

## Features

- Real-time bar-chart sorting animation
- Supports 6 major sorting algorithms:
  - Bubble Sort
  - Selection Sort
  - Insertion Sort
  - Merge Sort
  - Quick Sort
  - Heap Sort
- Fully formatted code samples for 5 languages
- KaTeX-rendered time & space complexities
- Step-through debugging mode
- Adjustable array size and animation speed
- Mobile-optimized UI with functioning hamburger menu
- Clean, modular component structure:
  - `BarVisualizer`
  - `ControlPanel`
  - `AlgorithmInfo`
  - `CodeTabs`
  - `AppNavbar`
  - `Footer`

## Technology Stack

- **React** (Vite-based JSX application)
- **Bootstrap 5** for layout and responsiveness
- **Prism.js** for syntax highlighting
- **KaTeX** for mathematical complexity display
- **JavaScript (ES Modules)**

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/sorting-visualizer-pro.git
cd sorting-visualizer-pro
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173/
```

## Build for Production

```bash
npm run build
```

A production-ready `dist/` folder will be generated.

## Folder Structure

```
src/
  api/
    algorithmsApi.js
  components/
    AlgorithmInfo.jsx
    AppNavbar.jsx
    BarVisualizer.jsx
    CodeTabs.jsx
    ControlPanel.jsx
    ComplexityTable.jsx
    Footer.jsx
    MathText.jsx
  engine/
    sortingEngine.js
    sortingMoves.js
  styles/
    styles.css
  App.jsx
  main.jsx
```

This structure ensures maintainability by separating UI, animations, data loading, math rendering, and sorting logic.

## Customization

All algorithm definitions and formatted code blocks are loaded remotely from your **custom JSON API**.  
To customize:

- Update `algorithms.json` in your API repo
- or modify `algorithmsApi.js` to fetch from a different endpoint
- Styling can be updated in `styles.css` (supports CSS variables for easy theme changes)

## License

This project is open for personal, educational, and portfolio use.  
Feel free to modify and extend it according to your requirements.
