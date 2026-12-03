from datetime import datetime, timedelta, timezone
import os
import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError, VerificationError

password_hasher = PasswordHasher()
SECRET_KEY = os.getenv("SECRET_KEY", "dev-only-change-this-secret-before-deploying")
ALGORITHM = "HS256"
TOKEN_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))


def hash_senha(senha: str) -> str:
    return password_hasher.hash(senha)


def verificar_senha(senha: str, senha_hash: str) -> bool:
    try:
        return password_hasher.verify(senha_hash, senha)
    except (VerifyMismatchError, VerificationError):
        return False


def criar_token(email: str) -> str:
    agora = datetime.now(timezone.utc)
    payload = {"sub": email, "iat": agora, "exp": agora + timedelta(minutes=TOKEN_MINUTES)}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
