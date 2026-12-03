from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.usuario import Usuario
from backend.schemas.usuario import CadastroUsuario, UsuarioPublico
from backend.services.seguranca import hash_senha

router = APIRouter(prefix="/api/usuarios", tags=["Usuários"])


@router.post("/cadastro", response_model=UsuarioPublico, status_code=status.HTTP_201_CREATED)
def cadastrar_usuario(dados: CadastroUsuario, db: Session = Depends(get_db)):
    existente = db.scalar(select(Usuario).where(Usuario.email == dados.email))
    if existente:
        raise HTTPException(status_code=409, detail="Este e-mail já está cadastrado.")

    usuario = Usuario(
        nome=dados.nome,
        email=dados.email,
        telefone=dados.telefone,
        senha_hash=hash_senha(dados.senha),
        tipo_cadastro=dados.tipo_cadastro,
        estabelecimento=dados.estabelecimento,
        cidade=dados.cidade,
    )
    db.add(usuario)
    db.commit()
    db.refresh(usuario)
    return usuario
