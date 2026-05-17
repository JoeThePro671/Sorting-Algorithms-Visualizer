# Sorting Algorithm Visualizer

A full-stack sorting algorithm visualizer built for local development. The React frontend generates arrays, sends them to a Python FastAPI backend, receives detailed animation steps, and visualizes every comparison, swap, overwrite, pivot, minimum, current item, and sorted element with animated bars.

## Technologies Used

- React
- Vite
- Normal CSS
- Python
- FastAPI
- Uvicorn

## Features

- Random array generation
- Animated vertical bar visualization
- Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort
- Python backend algorithm execution
- Detailed animation steps returned from the backend
- Algorithm selector
- Speed slider
- Array size slider
- Comparisons and swaps counters
- Algorithm information and complexity panel
- Color legend for every step type
- Disabled controls while sorting
- Reset and generate new array actions
- Responsive dark glass-style interface

## Run the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend runs at:

```text
http://localhost:8000
```

If port `8000` is already in use, run the backend on another port:

```bash
uvicorn main:app --reload --port 8010
```

## Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

If you changed the backend port, point Vite at the alternate API URL:

```bash
VITE_API_URL=http://localhost:8010/sort npm run dev
```

## Team Roles

- React/frontend lead
- Python algorithms/backend lead
- UI/CSS lead
- Testing/docs/presentation lead

## How It Works

The frontend sends the current array and selected algorithm name to the backend. The backend runs the selected Python sorting algorithm and returns animation steps. The frontend then visualizes these steps by changing bar heights and colors.

Each step includes a type, related index or indices, and a snapshot of the array at that moment. The frontend uses the step type to color bars and update the displayed array during playback.
