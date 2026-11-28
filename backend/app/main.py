from fastapi import FastAPI

app = FastAPI(
    title="AgentSentinel API",
    description="Security gateway for autonomous AI agents",
    version="0.1.0"
)

@app.get("/")
def root():
    return {
        "project": "AgentSentinel",
        "status": "online"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "agentsentinel-backend"
    }
