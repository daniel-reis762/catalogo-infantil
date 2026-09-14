from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import hash_password
from app.models.usuario import PerfilUsuario, Usuario
from app.repositories.usuario_repository import get_by_email


def ensure_admin_exists(
    db: Session,
    email: str | None = None,
    password: str | None = None,
) -> None:
    admin_email = email or settings.admin_email
    admin_password = password or settings.admin_password

    if get_by_email(db, admin_email):
        return

    usuario = Usuario(
        nome="Administrador",
        email=admin_email,
        senha_hash=hash_password(admin_password),
        perfil=PerfilUsuario.ADMIN,
        ativo=True,
    )

    db.add(usuario)
    db.commit()