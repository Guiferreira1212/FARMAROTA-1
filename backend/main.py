from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import Base, engine
from backend.models import Medicamento, Usuario  # registra os modelos no metadata
from backend.routes import autenticacao, medicamentos, usuarios
from backend.services.semente import inserir_medicamentos_demonstrativos
from fastapi import HTTPException
from sqlalchemy import text

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    inserir_medicamentos_demonstrativos()
    yield


app = FastAPI(
    title="FarmaRota API",
    description="API do projeto acadêmico FarmaRota. Dados de medicamentos iniciais são demonstrativos.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "http://127.0.0.1:5501",
    "http://localhost:5501",
    "http://127.0.0.1:8000",
    "http://localhost:8000",
    "https://farmarota-ff5gxaca6-guiferreira1212.vercel.app",
    "https://farmarota-kogld4bcy-guiferreira1212.vercel.app",
    "https://farmarota.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(usuarios.router)
app.include_router(autenticacao.router)
app.include_router(medicamentos.router)


@app.get("/", tags=["Status"])
def inicio():
    return {"mensagem": "API FarmaRota funcionando", "documentacao": "/docs"}


@app.get("/health", tags=["Status"])
def health():
    return {"status": "ok"}

@app.get("/health/database", tags=["Status"])
def health_database():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "ok",
            "database": engine.dialect.name
        }

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Não foi possível conectar ao banco de dados."
        )