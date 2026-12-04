from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.medicamento import Medicamento
from backend.schemas.medicamento import MedicamentoResposta
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from backend.services.seguranca import verificar_token

router = APIRouter(prefix="/api/medicamentos", tags=["Medicamentos"])
bearer_scheme = HTTPBearer(auto_error=False)


def obter_usuario_logado(
    credenciais: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> str:
    if credenciais is None:
        raise HTTPException(
            status_code=401,
            detail="Faça login para continuar."
        )

    return verificar_token(credenciais.credentials)

@router.get("", response_model=list[MedicamentoResposta])
def listar_medicamentos(
    usuario_email: str = Depends(obter_usuario_logado),
    q: str | None = Query(default=None, description="Busca por nome ou princípio ativo"),
    programa: str | None = None,
    categoria: str | None = None,
    db: Session = Depends(get_db),
):
    consulta = select(Medicamento).order_by(Medicamento.nome)
    if q and q.strip():
        termo = f"%{q.strip()}%"
        consulta = consulta.where(
            (Medicamento.nome.ilike(termo)) | (Medicamento.principio_ativo.ilike(termo))
        )
    if categoria:
        consulta = consulta.where(Medicamento.categoria == categoria)

    resultados = list(db.scalars(consulta).all())
    if programa:
        # Filtra a lista JSON em Python: inclui itens com mais de um programa.
        resultados = [med for med in resultados if programa in (med.programas or [])]
    return resultados
