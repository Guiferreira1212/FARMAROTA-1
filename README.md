# FarmaRota

Projeto acadêmico com frontend HTML/CSS/JavaScript e API em Python usando FastAPI e SQLite.

## Requisitos
- Python 3.10 ou superior
- VS Code (opcional)

## Preparar o backend (Windows / PowerShell)
Abra o terminal na pasta principal do projeto e execute:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r backendequirements.txt
py -m uvicorn backend.main:app --reload
```

Se o PowerShell bloquear a ativação do ambiente, execute temporariamente:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

A API ficará em http://127.0.0.1:8000 e a documentação interativa em http://127.0.0.1:8000/docs.

## Abrir o frontend
Com o backend em execução, abra `frontend/html/index.html` com o Live Server. A extensão normalmente usa a porta 5500. O CORS já permite localhost/127.0.0.1 nas portas 5500 e 5501.

## Endpoints
- `GET /health` — estado da API
- `POST /api/usuarios/cadastro` — cria usuário
- `POST /api/auth/login` — autentica usuário e retorna token JWT
- `GET /api/medicamentos` — lista medicamentos
- `GET /api/medicamentos?q=losartana&programa=SUS&categoria=Hipertensão` — filtros opcionais

## Banco
O arquivo `backend/farmarota.db` é criado automaticamente na primeira execução. Não coloque esse banco no Git se for compartilhar dados locais.

## Dados demonstrativos
Os 11 medicamentos iniciais foram preservados do antigo `frontend/js/dados.js`. Os programas SUS/Farmácia Popular são dados fictícios de demonstração, não dados oficiais nem indicação de estoque ou disponibilidade.

## Segurança
As senhas são armazenadas com hash Argon2. Configure `SECRET_KEY` em um arquivo `backend/.env` antes de qualquer implantação pública. O endpoint de login existe para integração futura; o frontend enviado ainda não possui página de login.
