import jwt
from fastapi.testclient import TestClient
from sqlalchemy import delete, func, select

from app.core.bootstrap import ensure_admin_exists
from app.core.config import settings
from app.core.database import SessionLocal
from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)
from app.main import app
from app.models.usuario import Usuario

client = TestClient(app)


def test_password_hash_is_verifiable():
    senha = "senha-segura-123"

    senha_hash = hash_password(senha)

    assert senha_hash != senha
    assert verify_password(senha, senha_hash) is True
    assert verify_password("senha-errada", senha_hash) is False


def test_access_token_contains_user_and_profile():
    token = create_access_token(
        user_id=1,
        perfil="admin",
    )

    payload = jwt.decode(
        token,
        settings.secret_key,
        algorithms=["HS256"],
    )

    assert payload["sub"] == "1"
    assert payload["perfil"] == "admin"
    assert "exp" in payload


def test_login_rejects_invalid_credentials():
    response = client.post(
        "/api/auth/login",
        json={
            "email": "naoexiste@exemplo.com",
            "senha": "senha-errada",
        },
    )

    assert response.status_code == 401


def test_ensure_admin_exists_is_idempotent():
    email_teste = "admin-bootstrap-teste@exemplo.com"

    with SessionLocal() as db:
        db.execute(
            delete(Usuario).where(
                Usuario.email == email_teste
            )
        )
        db.commit()

        ensure_admin_exists(
            db,
            email=email_teste,
            password="senha-bootstrap-segura",
        )

        ensure_admin_exists(
            db,
            email=email_teste,
            password="senha-bootstrap-segura",
        )

        quantidade = db.scalar(
            select(func.count())
            .select_from(Usuario)
            .where(Usuario.email == email_teste)
        )

        assert quantidade == 1

        db.execute(
            delete(Usuario).where(
                Usuario.email == email_teste
            )
        )
        db.commit()

def test_app_startup_creates_configured_admin():
    email_original = settings.admin_email
    password_original = settings.admin_password

    email_teste = "admin-startup-teste@exemplo.com"

    try:
        settings.admin_email = email_teste
        settings.admin_password = "senha-startup-segura"

        with SessionLocal() as db:
            db.execute(
                delete(Usuario).where(
                    Usuario.email == email_teste
                )
            )
            db.commit()

        with TestClient(app):
            pass

        with SessionLocal() as db:
            usuario = db.scalar(
                select(Usuario).where(
                    Usuario.email == email_teste
                )
            )

            assert usuario is not None
            assert usuario.perfil.value == "admin"

            db.delete(usuario)
            db.commit()

    finally:
        settings.admin_email = email_original
        settings.admin_password = password_original