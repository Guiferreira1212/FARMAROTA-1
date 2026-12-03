from pydantic import BaseModel, ConfigDict, Field


class MedicamentoResposta(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)
    id: int
    nome: str
    principio_ativo: str = Field(serialization_alias="principioAtivo")
    categoria: str
    apresentacao: str
    programas: list[str]
    descricao: str
    demonstrativo: bool = True
