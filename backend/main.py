from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from algorithms import (
    bubble_sort,
    insertion_sort,
    merge_sort,
    quick_sort,
    selection_sort,
)


class SortRequest(BaseModel):
    array: List[int]
    algorithm: str


app = FastAPI(title="Sorting Algorithm Visualizer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


ALGORITHMS = {
    "bubble": bubble_sort,
    "selection": selection_sort,
    "insertion": insertion_sort,
    "merge": merge_sort,
    "quick": quick_sort,
}


@app.get("/")
def health_check():
    return {"message": "Sorting Visualizer API is running"}


@app.post("/sort")
def sort_array(payload: SortRequest):
    algorithm = payload.algorithm.lower()

    if algorithm not in ALGORITHMS:
        valid_names = ", ".join(ALGORITHMS.keys())
        raise HTTPException(
            status_code=400,
            detail=f"Invalid algorithm '{payload.algorithm}'. Use one of: {valid_names}.",
        )

    steps = ALGORITHMS[algorithm](payload.array)
    return {"steps": steps}
