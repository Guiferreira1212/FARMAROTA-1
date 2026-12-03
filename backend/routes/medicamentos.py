from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models.medicamento import Medicamento
from backend.schemas.medicamento import MedicamentoResposta

router = APIRouter(prefix="/api/medicamentos", tags=["Medicamentos"])


@router.get("", response_model=list[MedicamentoResposta])
def listar_medicamentos(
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
