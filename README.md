## Atividade de Frontend e Integração com Backend

Este projeto também atende aos requisitos da atividade de Frontend e Integração com Backend.

A aplicação possui um frontend desenvolvido em React com Tailwind CSS, integrado ao backend por meio do API Gateway. O sistema utiliza autenticação JWT, rotas protegidas, controle de acesso por tipo de usuário e operações completas de CRUD.

### Tecnologias utilizadas

* React
* Tailwind CSS
* Axios
* React Router DOM
* Django REST Framework
* JWT
* Docker
* Docker Compose

### Funcionalidades implementadas

* Tela de login integrada ao backend.
* Armazenamento do token JWT no navegador.
* Envio automático do token JWT nas requisições protegidas.
* Controle de acesso para usuários autenticados.
* Controle de acesso para usuários administradores.
* Navegação entre páginas.
* CRUD completo de usuários.
* CRUD completo de scooters, utilizadas como itens do sistema.
* Listagem de pedidos.
* Listagem de pagamentos.
* Criação de pedidos.
* Cancelamento de pedidos.
* Estorno de pagamentos após cancelamento.
* Mensagens de sucesso e erro.
* Interface responsiva para desktop e mobile.

### Execução com Docker

O projeto foi configurado para executar frontend e backend por meio do Docker Compose.

Para subir toda a aplicação, utilize:

```bash
docker compose up -d --build
```

Após a execução, acesse o frontend em:

```text
http://localhost:5173
```

O frontend acessa a API por meio do Gateway em:

```text
http://localhost:8000
```

### Serviços executados pelo Docker Compose

| Serviço         | Porta |
| --------------- | ----- |
| Frontend        | 5173  |
| Gateway         | 8000  |
| Product Service | 8001  |
| Order Service   | 8002  |
| Payment Service | 8003  |

### Usuário administrador de teste

```text
Usuário: gabriel
Senha: 123456
```

O usuário administrador pode cadastrar, editar e remover scooters, além de gerenciar usuários.

Usuários comuns podem fazer login, visualizar scooters, comprar scooters e acompanhar pedidos e pagamentos, respeitando as permissões definidas no backend.
