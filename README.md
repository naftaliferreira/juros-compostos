# Calculadora de Juros Compostos

Este é um aplicativo de planejamento financeiro construído com Angular que simula o crescimento de investimentos através do cálculo de juros compostos. O projeto tem como objetivo principal ajudar os usuários a visualizarem o potencial de seus rendimentos ao longo do tempo, resolvendo a dor de cabeça de cálculos financeiros manuais.

## Tecnologias

- **Angular**: Framework JavaScript para a construção da interface de usuário, utilizando a arquitetura de **Componentes Standalone**.
- **TypeScript**: Adiciona tipagem estática, garantindo um código mais seguro e robusto.
- **CSS**: Utilizado para a estilização da interface, com um design limpo e moderno que transmite clareza e confiança.

## Funcionalidades

- **Cálculo de Juros Compostos**: Calcula o montante final e o total de juros com base no capital inicial, taxa de juros e tempo de aplicação.
- **Formulário Interativo**: Campos de entrada para dados de investimento conectados diretamente à lógica da aplicação via `ngModel`.
- **Exibição Condicional**: O resultado do cálculo é exibido na tela somente após o usuário inserir os dados e clicar no botão "Calcular".
- **Design Responsivo**: A interface é centralizada e se adapta bem a diferentes tamanhos de tela.

## Como Executar o Projeto

Para rodar a aplicação localmente, siga os seguintes passos no seu terminal:

1.  Navegue até o diretório do projeto:
    ```bash
    cd juros-compostos
    ```
2.  Instale as dependências (caso ainda não tenha feito):
    ```bash
    npm install
    ```
3.  Inicie o servidor de desenvolvimento:
    ```bash
    ng serve
    ```
A aplicação estará disponível em `http://localhost:4200/`.

---

## Estrutura do Projeto

- **`src/app/app.ts`**: Contém a lógica principal da calculadora, incluindo as variáveis de estado e a função `calcularJuros()`.
- **`src/app/app.html`**: Define a estrutura do formulário de entrada e a área de exibição dos resultados.
- **`src/app/app.css`**: Responsável por toda a estilização da aplicação, incluindo o layout centralizado.
- **`src/main.ts`**: O ponto de entrada da aplicação que inicializa o `AppComponent`.

## Funcionalidades Futuras

O projeto pode ser expandido para incluir as seguintes funcionalidades:

1.  **Gráfico de Projeção**: Adicionar um gráfico que ilustra visualmente o crescimento do capital ao longo dos anos.
2.  **Variações de Período**: Incluir opções para diferentes períodos de capitalização (mensal, trimestral, semestral), além da anual.
3.  **Salvar Simulações**: Permitir que o usuário salve e acesse simulações anteriores.

---

## Detalhe do projeto

![imagem do projeto](./src/media/image/Captura.png)