from sqlalchemy import Boolean, Integer, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column
from backend.database import Base


class Medicamento(Base):
    __tablename__ = "medicamentos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    nome: Mapped[str] = mapped_column(String(160), nullable=False, index=True)
    principio_ativo: Mapped[str] = mapped_column(String(200), nullable=False)
    categoria: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    apresentacao: Mapped[str] = mapped_column(String(160), nullable=False)
    programas: Mapped[list] = mapped_column(JSON, nullable=False, default=list)
    descricao: Mapped[str] = mapped_column(Text, nullable=False)
    demonstrativo: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
