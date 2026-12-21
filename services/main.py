import uvicorn
from fastapi import FastAPI

from services.evals.afterburn_evals.api import router as evals_router

app = FastAPI(title="Afterburn evaluations")
app.include_router(evals_router)


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
