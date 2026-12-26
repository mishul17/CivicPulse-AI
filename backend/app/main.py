
from fastapi import FastAPI

# Create the FastAPI application
app = FastAPI(
    title="CivicPulse AI",
    description="An AI-powered urban civic issue reporting and analytics system.",
    version="1.0.0"
)


# Root endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to CivicPulse AI!",
        "project": "CivicPulse AI",
        "status": "Running"
    }


# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CivicPulse AI API"
    }
