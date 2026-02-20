# 💰 Sistema de Gestão de Cobranças

Um sistema para gerenciamento de cobranças de clientes, permitindo o cadastro, edição, busca e controle de pagamentos. Desenvolvido com foco em usabilidade e agilidade no preenchimento de dados.

![alt text](<sistema cobrança .jpeg>)

## 🛠️Tecnologias Utilizadas

### Front-end

- **React19 (vite)**: Biblioteca base para a construção da interface.

- **Axios**: Cliente HTTP para consumo da API.

- **Hooks** (useState, useEffect, useRef): para controle de fluxo e UX.

- **CSS3**: Estilização personalizada com layouts flexíveis.

### Back-end (API)

- **Java 21**: Versão mais recente com foco em performance.

- **Spring Boot 3**: Framework para agilidade no desenvolvimento.

- **Spring Data JPA**: Abstração da camada de persistência.

- **MySQL**: Banco de dados relacional para armazenamento seguro.

- **Bean Validation**: Garantia de integridade dos dados no servidor.

- **Lombok**: Redução de código boilerplate (Getters/Setters).

## ✨Funcionalidades principais

### No Frontend

- **Máscaras Automáticas**: Formatação em tempo real para CPF, Telefone e Moeda (BRL).

- **Fluxo por Teclado**: Função pularFoco que permite navegar entre os campos do formulário usando a tecla Enter.

**Paginação Inteligente**: Navegação por páginas controlada pelo backend para suportar grandes volumes de dados.

- **Busca em Tempo Real**: Filtro de clientes por nome diretamente na barra de busca.

- **Auto-Scroll**: O sistema centraliza o formulário automaticamente ao iniciar uma edição ou nova cobrança.

### No Backend (Regras de Negócio)

- **CRUD quase completo**: Endpoints para listar, buscar por ID, criar, atualizar.

- **Baixa Automática**: Endpoint específico para registrar pagamentos, que define o status como PAGO e registra a data exata da transação.

- **CORS Configurado**: Pronto para comunicação segura entre domínios diferentes.

## 📂 Estrutura do Projeto

### Backend (Spring Boot)

- **controller**: Endpoints REST da aplicação.

- **entity**: Modelagem das tabelas do banco de dados (Cobranca, Status).

- **repository**: Interfaces de comunicação com o banco (Spring Data JPA).

- **service**: Camada de lógica de negócio.

### Frontend (React)

- **CobrancaForm**: Componente com lógica de máscaras e referências de foco.

- **CobrancaTable**: Exibição dos dados com tratamento de moedas e datas.

- **Pagination**: Controle visual da navegação entre páginas.

## 🚀 Como Executar

1. **Backend**

- Certifique-se de ter o MySQL instalado e um banco chamado cobranca_db criado.

- Configure suas credenciais no arquivo application.properties.

- Execute o projeto via sua IDE ou terminal:

```bash
mvn spring-boot:run
```

2. **Frontend**

Entre na pasta do projeto:

```bash
npm install
npm run dev
```

## 📂 Estrutura de Endpoints (API)

| Método   | Endpoint                | Descrição                                     |
| :------- | :---------------------- | :-------------------------------------------- |
| **GET**  | `/cobranca?page=...`    | Lista cobranças com paginação                 |
| **POST** | `/cobranca`             | Cria uma nova cobrança (Inicia como PENDENTE) |
| **PUT**  | `/cobranca/{id}`        | Atualiza todos os dados de uma cobrança       |
| **PUT**  | `/cobranca/{id}/pagar/` | Registra pagamento e data atual               |

## 👩‍💻 Desenvolvido por:

Rosa Mendes
