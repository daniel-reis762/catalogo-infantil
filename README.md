# Catálogo Infantil

Sistema de catálogo online e gestão de estoque para uma loja de roupas infantis. O projeto tem como objetivos facilitar a consulta de peças, tamanhos e preços pelos clientes e reunir o controle de estoque e vendas em uma área de trabalho para a equipe da loja.

## Funcionalidades implementadas

- Frontend em React com rotas para catálogo, login e administração, além de uma página 404 para endereços desconhecidos. O catálogo provisório consulta a rota de saúde da API e informa o estado da conexão.
- Layouts público e administrativo responsivos, com navegação, cabeçalho e rodapé reutilizáveis.
- API FastAPI com rota de saúde, documentação interativa e especificação OpenAPI.
- Login por e-mail e senha para usuários ativos, com senha armazenada como hash Argon2 e emissão de token JWT.
- Criação do administrador inicial na partida do backend, caso ainda não exista um usuário com o e-mail configurado. A tabela `usuarios` precisa existir antes da inicialização.
- Modelo de usuários com os valores de perfil `admin` e `funcionario`. O login inclui o perfil no JWT. O gerenciamento de contas e a autorização por perfil estão previstos no roadmap.
- Persistência em PostgreSQL, migração inicial com Alembic e testes de saúde, autenticação e criação do administrador.

## Tecnologias e arquitetura

| Camada | Tecnologias | Estado |
| --- | --- | --- |
| Interface web | React, React Router, JavaScript e Vite, com Node.js 24 na imagem Docker | Navegação entre páginas provisórias com layouts responsivos. |
| API | Python 3.12 na imagem Docker, FastAPI, Uvicorn e Pydantic Settings | Implementada. |
| Persistência | PostgreSQL 17, SQLAlchemy 2 e psycopg | Implementada para usuários. |
| Migrações | Alembic | Revisão inicial da tabela `usuarios`. |
| Ambiente de desenvolvimento | Docker e Docker Compose | Serviços `db`, `backend` e `frontend` declarados. |
| Testes e análise estática | pytest, HTTPX, Ruff e ESLint | pytest, HTTPX e Ruff no backend e ESLint no frontend. |

O backend organiza o fluxo de autenticação em rotas HTTP, serviços e repositórios. As rotas validam a entrada com os schemas, o serviço aplica as regras de autenticação e o repositório consulta os modelos do SQLAlchemy no PostgreSQL. O Alembic gerencia o esquema, e o Compose usa o volume `postgres_data` para persistir os dados.

```text
catalogo-infantil/
├── backend/
│   ├── app/
│   │   ├── api/routes/      # Rotas de saúde e autenticação
│   │   ├── core/            # Configuração, banco, segurança e administrador inicial
│   │   ├── models/          # Modelos SQLAlchemy
│   │   ├── repositories/    # Consultas ao banco
│   │   ├── schemas/         # Dados de entrada e saída da API
│   │   ├── services/        # Regras da aplicação
│   │   └── main.py          # Inicialização do FastAPI
│   ├── alembic/versions/     # Revisões do banco
│   ├── tests/               # Testes do backend
│   ├── Dockerfile
│   ├── alembic.ini
│   └── pyproject.toml
├── frontend/
│   ├── src/
│   │   ├── components/     # Componentes da interface
│   │   ├── contexts/       # Reservado para contextos React
│   │   ├── layouts/        # Layouts compartilhado, público e administrativo
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── routes/         # Rotas da aplicação
│   │   ├── services/       # Comunicação com a API
│   │   └── styles/         # Estilos da interface
│   ├── Dockerfile
│   ├── eslint.config.js
│   ├── package.json
│   └── vite.config.js
├── .env.example             # Modelo de configuração local
└── docker-compose.yml
```

## Instalação local

### Pré-requisitos

- Git e Docker Engine ou Docker Desktop em execução, com o Docker Compose disponível via `docker compose`.
- PowerShell para os comandos abaixo.
- Acesso ao registro de imagens Docker e aos registros de pacotes Python e npm ao preparar o ambiente pela primeira vez.

Clone o repositório e prepare o arquivo de configuração na raiz.

```powershell
git clone https://github.com/daniel-reis762/catalogo-infantil.git
Set-Location catalogo-infantil
Copy-Item .env.example .env
```

Se já houver um `.env` local, use o arquivo existente. Preencha os valores antes de subir os serviços.

### Variáveis de ambiente

| Variável | Finalidade |
| --- | --- |
| `POSTGRES_DB` | Nome do banco criado pelo serviço `db`. |
| `POSTGRES_USER` | Usuário do banco. |
| `POSTGRES_PASSWORD` | Senha do usuário do banco. Para o ambiente local, use um valor seguro composto por caracteres válidos na URL. |
| `DATABASE_URL` | URL usada pelo backend e pelo Alembic. Na rede do Compose, siga o formato `postgresql+psycopg://<usuario>:<senha>@db:5432/<banco>`, com os mesmos valores das variáveis `POSTGRES_*`. |
| `SECRET_KEY` | Chave privada usada para assinar os tokens JWT. Use um valor aleatório de alta entropia. |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Validade do token em minutos. O backend usa `480` quando a variável está ausente. |
| `ADMIN_EMAIL` | E-mail da conta de administrador inicial. |
| `ADMIN_PASSWORD` | Senha usada na criação da conta inicial. Alterar a variável após a criação mantém a senha já registrada no banco. |
| `VITE_API_URL` | URL base da API acessível pelo navegador. O Compose usa `http://localhost:8001` se o valor estiver ausente ou vazio. |

O `.env` é ignorado pelo Git. Mantenha as credenciais nesse arquivo local e use valores fictícios em documentação e exemplos versionados. Variáveis com prefixo `VITE_` podem ser incluídas no código enviado ao navegador, por isso devem conter apenas valores públicos.

### Docker Compose

O Compose publica a API em `http://localhost:8001` e o frontend em `http://localhost:5174`. As portas internas são `8000` e `5173`, respectivamente. O PostgreSQL usa `db:5432` na rede interna e fica sem porta publicada no host. A origem liberada pelo CORS da API é `http://localhost:5174`.

Na raiz do projeto, construa as imagens, aguarde o PostgreSQL ficar pronto e aplique as migrações antes de iniciar a aplicação. O backend consulta a tabela `usuarios` durante a inicialização.

```powershell
docker compose config --quiet
docker compose build backend frontend
docker compose up -d --wait db
docker compose run --rm --no-deps backend alembic upgrade head
docker compose up -d --wait db backend frontend
docker compose ps --services --status running
```

Confirme a disponibilidade da API. A resposta esperada é `200 OK` com `{"status":"ok"}`.

```powershell
Invoke-RestMethod http://localhost:8001/api/health
```

Para parar os serviços e preservar o volume do banco, execute `docker compose stop frontend backend db`.

### Frontend

Abra [http://localhost:5174](http://localhost:5174) no navegador. O React Router permite navegar pelos links ou abrir as rotas diretamente.

| Rota | Página | Layout |
| --- | --- | --- |
| `/` | Catálogo público provisório e verificação da API. | Público |
| `/login` | Página provisória para a futura tela de autenticação. | Público |
| `/admin` | Página administrativa provisória. | Administrativo |
| Demais endereços | Página 404 com link para voltar ao catálogo. | Público |

O catálogo consulta `GET /api/health` usando `VITE_API_URL` e mostra **API disponível** quando a resposta contém `status: "ok"`. O botão **Verificar novamente** repete a consulta.

Os layouts seguem uma abordagem mobile-first. O cabeçalho organiza a marca e a navegação em duas linhas nas telas pequenas e em uma linha nas telas largas.

Com o serviço `frontend` em execução, gere o build de produção e rode o ESLint.

```powershell
docker compose exec -T frontend npm run build
docker compose exec -T frontend npm run lint
```

O Vite recarrega as alterações em `frontend/src/`. Após modificar o `index.html`, as dependências ou a configuração do Vite ou do ESLint, recrie a imagem e o serviço com `docker compose up -d --build frontend`.

### Migrações e testes

Com o backend em execução, verifique se o banco está na revisão mais recente e consulte o histórico de migrações.

```powershell
docker compose exec -T backend alembic current --check-heads
docker compose exec -T backend alembic history
```

A revisão inicial `77afed0db0fa` cria a tabela `usuarios`. Ao mudar os modelos, gere uma revisão com `docker compose exec backend alembic revision --autogenerate -m "descreva a alteracao"` e revise o arquivo em `backend/alembic/versions/` antes de aplicá-lo.

Execute os testes em um ambiente de desenvolvimento descartável, com a migração aplicada. Os testes de autenticação criam, consultam e removem registros de teste no banco configurado em `DATABASE_URL`.

```powershell
docker compose exec -T backend python -m pytest
docker compose exec -T backend ruff check .
```

## Endpoints disponíveis

URL base local da API em `http://localhost:8001`.

| Método | Caminho | Comportamento |
| --- | --- | --- |
| `GET` | `/api/health` | Retorna `200 OK` com `{"status":"ok"}`. |
| `POST` | `/api/auth/login` | Recebe um JSON com `email` e `senha`. Retorna `200 OK` com `access_token` e `token_type` igual a `bearer`. Retorna `401` quando as credenciais são inválidas ou o usuário está inativo e `422` quando o corpo da requisição é inválido. |
| `GET` | `/docs` | Documentação interativa no Swagger UI. |
| `GET` | `/redoc` | Referência da API no ReDoc. |
| `GET` | `/openapi.json` | Especificação OpenAPI em JSON. |

## Roadmap de desenvolvimento

| Etapa | Status | Escopo |
| --- | --- | --- |
| 1. Fundação do projeto | Concluída | Estrutura do repositório, API, banco de dados, migração inicial e ambiente Docker. |
| 2. Documentação inicial | Concluída | Instruções de instalação, configuração, uso da API e execução do frontend. |
| 3. Frontend base e autenticação | Em andamento | Estrutura inicial com React e Vite, rotas e layouts responsivos disponíveis. A integração com a API de login está planejada. |
| 4. Gerenciamento de produtos | Planejada | Cadastro de peças com até três fotos e preços individuais por tamanho. |
| 5. Controle de estoque | Planejada | Acompanhamento do estoque por produto e tamanho. |
| 6. Catálogo público e integração com WhatsApp | Planejada | Catálogo responsivo com pesquisa e filtros de produtos e integração com WhatsApp. |
| 7. Registro e histórico de vendas | Planejada | Registro, consulta ao histórico e cancelamento de vendas. |
| 8. Dashboard administrativo | Planejada | Painel para a equipe acompanhar a operação da loja. |
| 9. Gerenciamento de usuários e permissões | Planejada | Gerenciamento de contas e permissões para os perfis de administrador e funcionário. |
| 10. Hospedagem e publicação | Planejada | Configuração do ambiente de produção e publicação do sistema. |

## Branches e Conventional Commits

Use `main` como base e crie branches curtas com o padrão `<tipo>/<descricao-em-kebab-case>`. Exemplos incluem `feat/catalogo-publico`, `fix/validacao-login`, `docs/readme-projeto` e `chore/fundacao-projeto`.

Use Conventional Commits no formato `tipo(escopo): descrição`, com escopo opcional e descrição curta. Use `feat` para funcionalidades, `fix` para correções, `docs` para documentação, `test` para testes, `refactor` para refatorações e `chore` para manutenção.

```text
feat(auth): implementa login de usuarios
fix(estoque): corrige atualizacao de saldo
docs: atualiza instrucoes de instalacao
```
