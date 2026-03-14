from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Taizo VideoAI API",
    description="Backend API for Taizo VideoAI SaaS Platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from routers import auth, workspaces

app.include_router(auth.router)
app.include_router(workspaces.router)

@app.get("/")
async def root():
    return {"message": "Welcome to Taizo VideoAI API", "status": "operational"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
