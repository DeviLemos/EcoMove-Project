# language: pt

Funcionalidade: Sistema EcoMove de venda de scooters elétricas

  Como usuário do sistema
  Quero visualizar scooters, realizar compras e acompanhar pedidos
  Para comprar scooters elétricas de forma simples e segura


  Cenário: Usuário visualiza scooters disponíveis
    Dado que existem scooters cadastradas no sistema
    Quando o usuário acessa a página inicial
    Então o sistema deve exibir a lista de scooters disponíveis


  Cenário: Administrador cadastra uma nova scooter
    Dado que o usuário está autenticado como administrador
    Quando ele acessa a página de cadastro de scooter
    E informa nome, marca, preço, bateria, velocidade e estoque
    Então o sistema deve cadastrar a scooter
    E a scooter deve aparecer na listagem de produtos


  Cenário: Usuário comum não pode cadastrar scooter
    Dado que o usuário está autenticado como usuário comum
    Quando ele tenta cadastrar uma nova scooter
    Então o sistema deve bloquear a operação
    E deve informar que o usuário não possui permissão


  Cenário: Usuário realiza login com sucesso
    Dado que o usuário possui uma conta cadastrada
    Quando ele informa usuário e senha válidos
    Então o sistema deve gerar um token JWT
    E liberar o acesso às áreas protegidas


  Cenário: Usuário cria um pedido
    Dado que existe uma scooter cadastrada
    E o usuário está autenticado
    Quando ele escolhe quantidade, tipo de frete e forma de pagamento
    E confirma a compra
    Então o sistema deve criar um pedido
    E deve calcular o valor total da compra


  Cenário: Sistema gera pagamento automaticamente
    Dado que um pedido foi criado
    Quando o Order Service solicita o pagamento ao Payment Service
    Então o sistema deve registrar um pagamento
    E o pagamento deve ficar associado ao pedido


  Cenário: Usuário visualiza pedidos
    Dado que existem pedidos cadastrados no sistema
    E o usuário está autenticado
    Quando ele acessa a página de pedidos
    Então o sistema deve exibir a lista de pedidos


  Cenário: Usuário visualiza pagamentos
    Dado que existem pagamentos cadastrados no sistema
    E o usuário está autenticado
    Quando ele acessa a página de pagamentos
    Então o sistema deve exibir a lista de pagamentos


  Cenário: Usuário cancela um pedido
    Dado que existe um pedido criado
    E o pedido ainda não foi cancelado
    Quando o usuário solicita o cancelamento do pedido
    Então o sistema deve alterar o status do pedido para CANCELADO


  Cenário: Sistema estorna pagamento de pedido cancelado
    Dado que existe um pagamento associado a um pedido
    Quando o pedido é cancelado
    Então o sistema deve alterar o status do pagamento para ESTORNADO


  Cenário: Usuário não autenticado tenta acessar área protegida
    Dado que o usuário não está autenticado
    Quando ele tenta acessar pedidos ou pagamentos
    Então o sistema deve redirecionar o usuário para a página de login