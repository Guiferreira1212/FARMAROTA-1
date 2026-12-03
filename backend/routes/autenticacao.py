from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.usuario import Usuario
from backend.services.seguranca import criar_token, verificar_senha

router = APIRouter(prefix="/api/auth", tags=["Autenticação"])


class LoginDados(BaseModel):
    email: str
    senha: str = Field(min_length=1, max_length=128)


@router.post("/login")
def login(dados: LoginDados, db: Session = Depends(get_db)):
    usuario = db.scalar(select(Usuario).where(Usuario.email == dados.email.strip().lower()))
    if not usuario or not verificar_senha(dados.senha, usuario.senha_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="E-mail ou senha incorretos.",
        )
    return {
        "access_token": criar_token(usuario.email),
        "token_type": "bearer",
        "usuario": {"id": usuario.id, "nome": usuario.nome, "email": usuario.email,
                    "tipo_cadastro": usuario.tipo_cadastro},
    }
