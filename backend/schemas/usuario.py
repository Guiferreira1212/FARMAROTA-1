import re
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class CadastroUsuario(BaseModel):
    nome: str = Field(min_length=3, max_length=120)
    email: str = Field(min_length=5, max_length=255)
    telefone: str | None = Field(default=None, max_length=20)
    senha: str = Field(min_length=8, max_length=128)
    confirmar_senha: str = Field(min_length=8, max_length=128)
    tipo_cadastro: str = Field(default="usuario")
    estabelecimento: str | None = Field(default=None, max_length=160)
    cidade: str | None = Field(default=None, max_length=100)

    @field_validator("nome")
    @classmethod
    def limpar_nome(cls, value: str) -> str:
        value = " ".join(value.split())
        if len(value) < 3:
            raise ValueError("Informe seu nome completo.")
        return value

    @field_validator("email")
    @classmethod
    def validar_email(cls, value: str) -> str:
        value = value.strip().lower()
        if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", value):
            raise ValueError("Informe um e-mail válido.")
        return value

    @field_validator("telefone")
    @classmethod
    def limpar_telefone(cls, value: str | None) -> str | None:
        if not value:
            return None
        digits = re.sub(r"\D", "", value)
        if len(digits) not in (10, 11):
            raise ValueError("Telefone deve conter DDD e número.")
        return digits

    @field_validator("tipo_cadastro")
    @classmethod
    def validar_tipo(cls, value: str) -> str:
        if value not in ("usuario", "representante"):
            raise ValueError("Tipo de cadastro inválido.")
        return value

    @model_validator(mode="after")
    def validar_senhas_e_representante(self):
        if self.senha != self.confirmar_senha:
            raise ValueError("As senhas não são iguais.")
        if self.tipo_cadastro == "representante":
            if not self.estabelecimento or not self.estabelecimento.strip():
                raise ValueError("Informe o estabelecimento.")
            if not self.cidade or not self.cidade.strip():
                raise ValueError("Informe a cidade.")
        else:
            self.estabelecimento = None
            self.cidade = None
        return self


class UsuarioPublico(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    nome: str
    email: str
    telefone: str | None
    tipo_cadastro: str
    estabelecimento: str | None
    cidade: str | None
