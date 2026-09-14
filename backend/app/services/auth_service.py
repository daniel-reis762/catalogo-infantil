from sqlalchemy.orm import Session

from app.core.security import (
    create_access_token,
    verify_password,
)
from app.repositories.usuario_repository import get_by_email


def authenticate(
    db: Session,
    email: str,
    senha: str,
) -> str | None:
    usuario = get_by_email(db, email)

    if usuario is None:
        return None

    if not usuario.ativo:
        return None

    if not verify_password(
        senha,
        usuario.senha_hash,
    ):
        return None

    return create_access_token(
        user_id=usuario.id,
        perfil=usuario.perfil.value,
    )