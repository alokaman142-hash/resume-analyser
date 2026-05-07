from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import resume

app = FastAPI()

# ✅ ADD THIS (CORS configuration)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# existing routes
app.include_router(resume.router)

@app.get("/")
def home():
    return {"message": "Resume Analyzer API Running 🚀"}