#  Biblioteca Digital

Um sistema de gerenciamento de biblioteca desenvolvido com React e Vite. O projeto permite visualizar o acervo de livros, consultar disponibilidade, registrar empréstimos e devoluções, realizar reservas e acompanhar as atividades realizadas.

## Funcionalidades

- Visualização dos livros disponíveis no acervo.
- Filtro de livros por gênero.
- Empréstimo e devolução de livros.
- Consulta da disponibilidade de um livro.
- Reserva de livros emprestados por meio de e-mail.
- Painel com o histórico de atividades.
- Alternância entre tema claro e escuro.

##  Como executar o projeto

É necessário ter o Node.js e o npm instalados.

1. Clone o repositório:

   ```bash
   git clone URL_DO_REPOSITORIO
   ```

2. Entre na pasta do projeto:

   ```bash
   cd biblioteca
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço indicado pelo terminal, normalmente `http://localhost:5173`.

## 🛠️ Decisões técnicas

**React**

O React foi utilizado para construir a interface por meio de componentes. A aplicação foi dividida em partes menores, como `Header`, `BookGrid`, `LoanPanel`, `ReservationForm` e `ActivityPanel`, facilitando a organização do código.

**useState**

O hook `useState` é utilizado para controlar informações que mudam durante o uso da aplicação, como a lista de livros, o gênero selecionado, o e-mail, as reservas, as mensagens e o tema.

**Event Bus e Observer**

Foi utilizado um Event Bus para permitir a comunicação entre partes diferentes da aplicação. O padrão Observer aparece na emissão e na escuta de eventos, como as atividades de empréstimo, devolução, reserva e consulta.

**Tailwind CSS**

O Tailwind CSS foi utilizado para estilizar os componentes diretamente nas classes, permitindo ajustar cores, espaçamentos, bordas e a responsividade da interface.

**Vite**

O Vite é utilizado como ferramenta de desenvolvimento e execução do projeto.

## 📋 Resposta ao RF7

<!-- Inserir aqui a resposta ao RF7, conforme o enunciado e a implementação do projeto. -->

**RF7:** [Inserir a descrição do requisito.]

**Resposta:** [Explicar como o requisito foi atendido e em qual parte do sistema pode ser observado.]

## Diagrama do padrão Observer

O padrão Observer foi utilizado para registrar e comunicar atividades realizadas na biblioteca.

O Event Bus recebe os eventos emitidos pelas ações e os encaminha aos componentes que estão inscritos para recebê-los.

```mermaid
flowchart TD
    A[Usuário realiza uma ação] --> B[Componente da aplicação]
    B --> C[emit - Event Bus]
    C --> D[Evento activity]
    D --> E[ActivityPanel]
    E --> F[Histórico de atividades atualizado]
```

Exemplo de funcionamento:

1. O usuário realiza uma ação, como emprestar um livro.
2. O componente responsável emite um evento utilizando `emit`.
3. O Event Bus distribui o evento para os componentes inscritos.
4. O `ActivityPanel` recebe a informação e atualiza o histórico.

## 🖥️ Capturas de tela

### Desktop

![Biblioteca no desktop](docs/screenshots/desktop.png)

### Versão para celular

![Biblioteca no celular](docs/screenshots/celular.png)

### Tema escuro

![Biblioteca com tema escuro](docs/screenshots/tema-escuro.png)

## 📌 Histórico de commits

O desenvolvimento foi dividido em etapas, com commits para registrar a implementação de cada funcionalidade.

| Commit | Descrição |
|---|---|
| [`9122719`](https://github.com/aryselan/biblioteca/commit/91227190b2af2c259eed9d72a3e32fc47dc3d558) | Criação inicial do repositório. |
| [`b31be9d`](https://github.com/aryselan/biblioteca/commit/b31be9dcb6c32fc78081abd3dbc8ec599372b5ab) | Configuração do projeto com Vite, React e Tailwind CSS v4. |
| [`06b3e68`](https://github.com/aryselan/biblioteca/commit/06b3e683e1a8939428a41d38e0dba1cfadcc57ae) | Implementação do catálogo de livros e da estante. |
| [`1673d9e`](https://github.com/aryselan/biblioteca/commit/1673d9ee34c0ffab53db22546d89648f0adb6c2b) | Implementação do filtro por gênero. |
| [`ab46700`](https://github.com/aryselan/biblioteca/commit/ab46700adb1ebbd6d30266d9898ca2fc0f683c98) | Implementação de empréstimos, devoluções e contador de livros emprestados. |
| [`f89c235`](https://github.com/aryselan/biblioteca/commit/f89c2357664548fb218b8842ab747d0231faff50) | Implementação de reservas por e-mail e consulta de disponibilidade. |
| [`59fdf20`](https://github.com/aryselan/biblioteca/commit/59fdf2083134ac8fff94aad3c3282a854276af3f) | Implementação do painel de atividades e dos temas claro e escuro. |
| [`cfc580f`](https://github.com/aryselan/biblioteca/commit/cfc580fcf2cca657f493fc26e4744c6b6e7ec975) | Divisão do projeto em módulos e componentes. |
## 👩‍💻 Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- HTML
- CSS
- Git e GitHub