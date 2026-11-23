
import os

from flask import Flask, render_template

from config import config_por_ambiente
from backend.extensions import db, migrate, login_manager, csrf


def create_app(ambiente=None):
    ambiente = ambiente or os.environ.get("FLASK_ENV", "development")

    app = Flask(
        __name__,
        template_folder="../frontend/html",
        static_folder="../frontend",
        static_url_path="/static"
    )

    app.config.from_object(config_por_ambiente[ambiente])

    # Inicialização das extensões
    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    csrf.init_app(app)

    # Página inicial
    @app.route("/")
    def inicio():
        return render_template("index.html")

    # Página de cadastro
    @app.route("/cadastro")
    def cadastro():
        return render_template("cadastro.html")

    # Página de medicamentos
    @app.route("/medicamentos")
    def medicamentos():
        return render_template("consultar-medicamentos.html")

    # Página de login
    @app.route("/login")
    def login():
        return render_template("consultar-login.html")

    return app


if __name__ == "__main__":
    create_app().run(debug=True)
