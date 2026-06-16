# EcoMove Microservices

Sistema de e-commerce para venda de scooters elétricas, desenvolvido com arquitetura de microserviços, Django REST Framework, API Gateway, autenticação JWT, Docker, React e aplicação de padrões de projeto.

---

## Sumário

* [Objetivo do Projeto](#objetivo-do-projeto)
* [Arquitetura](#arquitetura)
* [Tecnologias Utilizadas](#tecnologias-utilizadas)
* [Serviços do Sistema](#serviços-do-sistema)
* [Padrões de Projeto](#padrões-de-projeto)
* [Clean Code e SOLID](#clean-code-e-solid)
* [TDD](#tdd)
* [BDD](#bdd)
* [Docker e Docker Compose](#docker-e-docker-compose)
* [Como Executar o Projeto](#como-executar-o-projeto)
* [Usuários e Permissões](#usuários-e-permissões)
* [Endpoints Principais](#endpoints-principais)
* [Fluxos de Teste](#fluxos-de-teste)
* [Deploy no Render](#deploy-no-render)
* [Observações Finais](#observações-finais)

---

## Objetivo do Projeto

O objetivo do projeto é demonstrar uma aplicação baseada em arquitetura de microserviços, aplicando conceitos de:

* arquitetura de software;
* separação de responsabilidades;
* API Gateway;
* autenticação JWT;
* padrões de projeto;
* Clean Code;
* princípios SOLID;
* TDD;
* BDD;
* Docker;
* Docker Compose;
* frontend integrado com backend;
* deploy em ambiente externo.

O sistema permite:

* visualizar scooters elétricas disponíveis;
* cadastrar scooters como administrador;
* realizar login com JWT;
* criar pedidos;
* gerar pagamentos automaticamente;
* listar pedidos;
* listar pagamentos;
* cancelar pedidos;
* simular estorno de pagamento;
* diferenciar permissões entre usuário comum e administrador.

---

## Arquitetura

O projeto segue uma arquitetura baseada em microserviços.

```text
ecomove-microservices/
├── frontend/
├── gateway/
├── product_service/
├── order_service/
├── payment_service/
├── docs/
│   └── bdd/
│       └── ecomove.feature
├── docker-compose.yml
└── README.md
```

O frontend não acessa diretamente os microserviços internos. Toda comunicação passa pelo Gateway.

```text
Frontend React
      ↓
API Gateway
      ↓
Product Service
Order Service
Payment Service
```

---

## Arquitetura de Microserviços

O projeto foi desenvolvido utilizando arquitetura de microserviços, onde cada parte principal do sistema é separada em um serviço independente.

Cada microserviço possui sua própria responsabilidade, suas próprias rotas e seu próprio banco de dados SQLite local, evitando que toda a aplicação fique concentrada em um único backend.

A comunicação entre os serviços acontece por meio de APIs REST.

A aplicação é composta pelos seguintes microserviços:

| Microserviço    | Responsabilidade                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------- |
| Gateway         | Centraliza as requisições do frontend, autenticação JWT e encaminhamento para os serviços internos |
| Product Service | Responsável pelo cadastro, listagem e consulta de scooters                                         |
| Order Service   | Responsável pela criação, listagem e cancelamento de pedidos                                       |
| Payment Service | Responsável pela criação, listagem e estorno de pagamentos                                         |

O frontend não acessa diretamente os microserviços internos. Ele se comunica apenas com o Gateway.

```text
Frontend React
      ↓
API Gateway
      ↓
Microserviços internos
```

Essa organização reduz o acoplamento entre as partes do sistema e facilita manutenção, evolução e escalabilidade.

Por exemplo, o serviço de pagamento pode ser alterado ou expandido sem afetar diretamente o serviço de produtos, desde que mantenha suas rotas de comunicação com os demais serviços.

---

### Comunicação entre Microserviços

O fluxo principal de comunicação ocorre da seguinte forma:

```text
Frontend
↓
Gateway
↓
Order Service
↓
Product Service
↓
Payment Service
```

Durante uma compra:

1. O usuário realiza a compra pelo frontend.
2. O frontend envia a requisição para o Gateway.
3. O Gateway encaminha a requisição para o Order Service.
4. O Order Service consulta o Product Service para buscar os dados da scooter.
5. O Order Service solicita ao Payment Service a criação do pagamento.
6. O pedido e o pagamento são registrados.

---

### Benefícios da Arquitetura

A arquitetura de microserviços traz benefícios como:

* separação de responsabilidades;
* menor acoplamento entre módulos;
* facilidade de manutenção;
* possibilidade de escalar serviços separadamente;
* organização do código por domínio;
* melhor alinhamento com sistemas distribuídos reais.

## Tecnologias Utilizadas

### Backend

* Python
* Django
* Django REST Framework
* Simple JWT
* SQLite
* Docker
* Docker Compose

### Frontend

* React
* Vite
* Axios
* React Router DOM
* CSS

### Documentação e Qualidade

* README
* Testes automatizados
* Cenários BDD em Gherkin
* Boas práticas de Clean Code
* Princípios SOLID

---

## Serviços do Sistema

| Serviço         | Porta | Responsabilidade               |
| --------------- | ----: | ------------------------------ |
| Frontend        |  5173 | Interface visual do usuário    |
| Gateway         |  8000 | Entrada principal da aplicação |
| Product Service |  8001 | Gerenciamento de scooters      |
| Order Service   |  8002 | Gerenciamento de pedidos       |
| Payment Service |  8003 | Gerenciamento de pagamentos    |

---

## Fluxo Principal da Aplicação

### Fluxo de compra

```text
Usuário acessa o frontend
↓
Visualiza scooters
↓
Escolhe quantidade, frete e pagamento
↓
Frontend envia requisição para o Gateway
↓
Gateway encaminha para o Order Service
↓
Order Service consulta o Product Service
↓
Order Service solicita pagamento ao Payment Service
↓
Pedido e pagamento são registrados
```

### Fluxo de cancelamento

```text
Usuário cancela um pedido
↓
Frontend envia DELETE para o Gateway
↓
Gateway encaminha para o Order Service
↓
Order Service altera o pedido para CANCELADO
↓
Order Service solicita estorno ao Payment Service
↓
Payment Service altera o pagamento para ESTORNADO
```

---

## Padrões de Projeto

O projeto utiliza pelo menos quatro padrões de projeto.

### 1. Singleton

Utilizado no Gateway para centralizar configurações da aplicação.

Objetivo:

* manter uma instância única de configuração;
* evitar repetição de dados de configuração;
* centralizar informações usadas pelo Gateway.

---

### 2. Factory Method

Utilizado no Payment Service para criação do processador de pagamento.

Exemplos de métodos de pagamento:

* PIX;
* Cartão;
* Boleto.

A Factory permite escolher o tipo de pagamento sem acoplar diretamente a lógica principal às classes concretas de pagamento.

---

### 3. Strategy

Utilizado no Order Service para cálculo de frete.

Exemplos de estratégias:

* Econômico;
* Expresso;
* Premium.

A Strategy permite trocar o algoritmo de cálculo de frete sem alterar a lógica principal de criação do pedido.

---

### 4. Observer

Utilizado no Order Service após a criação de um pedido.

Observadores simulados:

* notificação por e-mail;
* registro em log;
* atualização de estoque.

Esse padrão permite que várias ações sejam executadas automaticamente quando um pedido é criado.

---

## Clean Code e SOLID

O projeto aplica práticas de Clean Code e princípios SOLID para melhorar organização, manutenção e legibilidade.

### Clean Code

Foram aplicadas práticas como:

* nomes claros para arquivos, classes e métodos;
* separação por responsabilidades;
* organização em camadas;
* redução de acoplamento entre frontend e serviços;
* uso do Gateway como ponto único de entrada;
* padronização das rotas;
* documentação do projeto;
* separação entre lógica de produto, pedido e pagamento.

---

### SOLID

#### SRP — Single Responsibility Principle

Cada serviço possui uma responsabilidade principal:

| Serviço         | Responsabilidade          |
| --------------- | ------------------------- |
| Product Service | Gerenciar scooters        |
| Order Service   | Gerenciar pedidos         |
| Payment Service | Gerenciar pagamentos      |
| Gateway         | Roteamento e autenticação |
| Frontend        | Interface do usuário      |

---

#### OCP — Open/Closed Principle

O sistema permite extensão sem alteração direta da lógica principal.

Exemplos:

* novos tipos de frete podem ser adicionados por meio de novas Strategies;
* novos métodos de pagamento podem ser adicionados por meio da Factory.

---

#### DIP — Dependency Inversion Principle

O frontend não depende diretamente dos microserviços internos.

Ele se comunica apenas com o Gateway:

```text
Frontend → Gateway → Microserviços
```

Isso reduz o acoplamento e facilita manutenção.

---

## TDD

O projeto aplica TDD por meio da criação de testes automatizados para validação das principais regras de negócio.

Foram criados testes nos principais serviços da aplicação:

| Serviço         | Arquivo de teste                    | Quantidade |
| --------------- | ----------------------------------- | ---------: |
| Product Service | `product_service/scooters/tests.py` |   2 testes |
| Payment Service | `payment_service/payments/tests.py` |   2 testes |
| Order Service   | `order_service/orders/tests.py`     |   3 testes |
| Gateway         | `gateway/accounts/tests.py`         |    1 teste |

Total:

```text
8 testes automatizados
```

Os testes validam:

* criação de scooter;
* listagem de scooters;
* criação de pagamento;
* Factory de pagamento;
* estratégias de frete;
* autenticação JWT;
* geração de token de acesso;
* regras principais dos microserviços.

---

### Como executar os testes

Na raiz do projeto, execute:

```bash
docker compose run --rm product-service python manage.py test
docker compose run --rm payment-service python manage.py test
docker compose run --rm order-service python manage.py test
docker compose run --rm gateway python manage.py test
```

Resultado validado durante o desenvolvimento:

```text
Product Service: 2 testes OK
Payment Service: 2 testes OK
Order Service: 3 testes OK
Gateway: 1 teste OK

Total: 8 testes OK
```

---

## BDD

O projeto também possui documentação baseada em BDD, descrevendo os principais comportamentos esperados do sistema.

Os cenários estão documentados em:

```text
docs/bdd/ecomove.feature
```

Os cenários BDD abordam:

* visualização de scooters;
* cadastro de scooter por administrador;
* bloqueio de cadastro para usuário comum;
* login com JWT;
* criação de pedido;
* geração automática de pagamento;
* listagem de pedidos;
* listagem de pagamentos;
* cancelamento de pedido;
* estorno de pagamento;
* proteção de rotas para usuários não autenticados.

Exemplo de cenário:

```gherkin
Cenário: Usuário cria um pedido
  Dado que existe uma scooter cadastrada
  E o usuário está autenticado
  Quando ele escolhe quantidade, tipo de frete e forma de pagamento
  E confirma a compra
  Então o sistema deve criar um pedido
  E deve calcular o valor total da compra
```

---

## Docker e Docker Compose

O projeto utiliza Docker para containerizar os serviços.

Cada microserviço possui seu próprio Dockerfile.

O Docker Compose é utilizado para subir todos os serviços juntos.

Serviços definidos no `docker-compose.yml`:

```text
gateway
product-service
order-service
payment-service
```

Cada serviço Django executa migrations automaticamente ao iniciar.

Exemplo do comando usado nos Dockerfiles:

```dockerfile
CMD sh -c "python manage.py migrate && python manage.py runserver 0.0.0.0:8000"
```

As portas utilizadas são:

| Serviço         | Porta |
| --------------- | ----: |
| Gateway         |  8000 |
| Product Service |  8001 |
| Order Service   |  8002 |
| Payment Service |  8003 |
| Frontend        |  5173 |

---

## Como Executar o Projeto

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd ecomove-microservices
```

---

### 2. Subir os microserviços

Na raiz do projeto:

```bash
docker compose up -d --build
```

Esse comando sobe:

* Gateway;
* Product Service;
* Order Service;
* Payment Service.

---

### 3. Conferir containers

```bash
docker ps
```

Devem aparecer containers semelhantes a:

```text
ecomove-microservices-gateway-1
ecomove-microservices-product-service-1
ecomove-microservices-order-service-1
ecomove-microservices-payment-service-1
```

---

### 4. Caso apareçam containers antigos

Se aparecer aviso de containers órfãos, execute:

```bash
docker compose down --remove-orphans
docker compose up -d --build
```

---

## Como Executar o Frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

Acesse:

```text
http://localhost:5173/
```

---

## Usuários e Permissões

O sistema possui diferença entre usuário comum e administrador.

### Criar usuário administrador

Na raiz do projeto:

```bash
docker exec -it ecomove-microservices-gateway-1 python manage.py createsuperuser
```

Exemplo:

```text
Username: gabriel
Email: gabriel@email.com
Password: 123456
```

Caso o Django informe que a senha é fraca, confirme com:

```text
y
```

---

### Criar usuário comum

```bash
docker exec -it ecomove-microservices-gateway-1 python manage.py shell -c "from django.contrib.auth.models import User; User.objects.create_user(username='cliente', email='cliente@email.com', password='123456')"
```

---

### Permissões

| Tipo de usuário | Visualiza scooters | Compra | Vê pedidos | Vê pagamentos | Cadastra scooter |
| --------------- | ------------------ | ------ | ---------- | ------------- | ---------------- |
| Não autenticado | Sim                | Não    | Não        | Não           | Não              |
| Usuário comum   | Sim                | Sim    | Sim        | Sim           | Não              |
| Administrador   | Sim                | Sim    | Sim        | Sim           | Sim              |

---

## Acessos do Frontend

| Página            | URL                                  |
| ----------------- | ------------------------------------ |
| Scooters          | `http://localhost:5173/`             |
| Login             | `http://localhost:5173/login`        |
| Cadastrar Scooter | `http://localhost:5173/scooters/new` |
| Pedidos           | `http://localhost:5173/orders`       |
| Pagamentos        | `http://localhost:5173/payments`     |

---

## Endpoints Principais

Todas as requisições principais passam pelo Gateway na porta 8000.

---

### Autenticação

```text
POST http://localhost:8000/api/token/
POST http://localhost:8000/api/token/refresh/
```

---

### Scooters

```text
GET  http://localhost:8000/api/scooters/
POST http://localhost:8000/api/scooters/
GET  http://localhost:8000/api/scooters/1/
```

Observação:

* `GET` é público;
* `POST` exige usuário administrador autenticado com JWT.

---

### Pedidos

```text
GET    http://localhost:8000/api/orders/
POST   http://localhost:8000/api/orders/
DELETE http://localhost:8000/api/orders/1/
```

---

### Pagamentos

```text
GET  http://localhost:8000/api/payments/
POST http://localhost:8000/api/payments/
```

O estorno do pagamento é realizado automaticamente quando um pedido é cancelado.

---

## Teste Manual da API

### Gerar token JWT

```powershell
$body = @{
    username = "gabriel"
    password = "123456"
} | ConvertTo-Json

$token = Invoke-RestMethod `
    -Uri "http://localhost:8000/api/token/" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body

$headers = @{
    Authorization = "Bearer $($token.access)"
}
```

---

### Cadastrar scooter pelo terminal

```powershell
$body = @{
    nome = "EcoMove Urban"
    marca = "EcoMove"
    preco = "6149.90"
    bateria = 45
    velocidade = 25
    estoque = 10
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://localhost:8000/api/scooters/" `
    -Method Post `
    -ContentType "application/json" `
    -Headers $headers `
    -Body $body
```

---

### Criar pedido pelo terminal

```powershell
$body = @{
    scooter_id = 1
    quantidade = 1
    tipo_frete = "ECONOMICO"
    metodo_pagamento = "PIX"
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://localhost:8000/api/orders/" `
    -Method Post `
    -ContentType "application/json" `
    -Headers $headers `
    -Body $body
```

---

## Fluxos de Teste

### 1. Login

Acesse:

```text
http://localhost:5173/login
```

Entre com um usuário administrador.

---

### 2. Cadastrar scooter

Acesse:

```text
http://localhost:5173/scooters/new
```

Cadastre uma scooter.

---

### 3. Comprar scooter

Acesse:

```text
http://localhost:5173/
```

Escolha:

* quantidade;
* tipo de frete;
* forma de pagamento.

Depois clique em comprar.

---

### 4. Ver pedidos

Acesse:

```text
http://localhost:5173/orders
```

O pedido criado deverá aparecer.

---

### 5. Ver pagamentos

Acesse:

```text
http://localhost:5173/payments
```

O pagamento deverá aparecer.

---

### 6. Cancelar pedido

Na tela de pedidos, clique em:

```text
Cancelar pedido
```

O status do pedido deverá mudar para:

```text
CANCELADO
```

O pagamento relacionado deverá mudar para:

```text
ESTORNADO
```

---

### 7. Testar usuário comum

Crie um usuário comum e faça login com ele.

Tente acessar:

```text
http://localhost:5173/scooters/new
```

O sistema deve impedir o cadastro de scooters.

---

### 8. Testar rotas protegidas

Clique em sair e tente acessar:

```text
http://localhost:5173/orders
```

ou:

```text
http://localhost:5173/payments
```

O sistema deve redirecionar para a tela de login.

---

## Deploy no Render

O projeto foi publicado no Render com finalidade acadêmica e demonstrativa.

### Links do Projeto

| Serviço         | Link                                         |
| --------------- | -------------------------------------------- |
| Frontend        | https://ecomove-frontend.onrender.com        |
| Gateway         | https://ecomove-gateway.onrender.com         |
| Product Service | https://ecomove-product-service.onrender.com |
| Order Service   | https://ecomove-order-service.onrender.com   |
| Payment Service | https://ecomove-payment-service.onrender.com |

### Usuário Administrador para Teste

Para acessar as funcionalidades administrativas do sistema publicado, utilize:

**Usuário:** gabriel
**Senha:** 123456

Com esse usuário é possível:

* fazer login;
* cadastrar scooters;
* comprar scooters;
* visualizar pedidos;
* visualizar pagamentos;
* cancelar pedidos;
* verificar o pagamento com status ESTORNADO após o cancelamento.

### Observação sobre o Render

O projeto foi publicado no plano gratuito do Render. Por isso, o primeiro acesso pode demorar alguns segundos, pois os serviços podem ficar inativos após um período sem uso.

Além disso, o projeto utiliza SQLite para facilitar a execução acadêmica. Em um ambiente de produção, o ideal seria utilizar PostgreSQL ou outro banco de dados persistente para cada microserviço.

### Observação sobre o banco de dados

Como o deploy utiliza SQLite dentro dos serviços, os dados podem ser reiniciados caso o serviço seja redeployado ou reiniciado pelo Render.

Para facilitar a demonstração, o Gateway cria automaticamente um usuário administrador com base nas variáveis de ambiente configuradas no Render.


### Observação sobre produção

Em ambiente de produção, recomenda-se substituir o SQLite por PostgreSQL ou outro banco persistente.

Também é recomendado configurar as URLs dos microserviços por variáveis de ambiente, evitando URLs fixas como:

```text
http://product-service:8001
http://order-service:8002
http://payment-service:8003
```

---

## Observações Finais

Este projeto foi desenvolvido com finalidade acadêmica para demonstrar a aplicação prática de uma arquitetura baseada em microserviços.

A aplicação foi separada em serviços independentes, cada um com uma responsabilidade específica dentro do sistema:

* Gateway, responsável por centralizar as requisições e autenticação;
* Product Service, responsável pelo gerenciamento das scooters;
* Order Service, responsável pelos pedidos;
* Payment Service, responsável pelos pagamentos;
* Frontend React, responsável pela interface do usuário.

A arquitetura de microserviços permitiu reduzir o acoplamento entre as partes do sistema, facilitando a organização, manutenção e evolução da aplicação.

Além dos microserviços, o projeto também aplica conceitos importantes estudados na disciplina, como:

* API Gateway;
* autenticação JWT;
* controle de permissões;
* Docker e Docker Compose;
* padrões de projeto;
* Clean Code;
* princípios SOLID;
* TDD com testes automatizados;
* BDD com cenários de comportamento;
* integração entre frontend e backend;
* preparação para deploy no Render.

O sistema utiliza SQLite para facilitar a execução local em ambiente acadêmico. Em um ambiente real de produção, seria recomendado utilizar bancos de dados persistentes e independentes para cada serviço, como PostgreSQL.

O projeto demonstra um fluxo completo de compra, incluindo cadastro de scooters, criação de pedidos, geração de pagamentos, cancelamento de pedidos e simulação de estorno de pagamento.


---

## Autor

Gabriel Cardoso de Lemos