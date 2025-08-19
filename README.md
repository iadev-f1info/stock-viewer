# Aplicação Web - Evolução das Ações Mater Dei e Dasa

Esta aplicação web permite visualizar a evolução das ações da Mater Dei (MATD3) e da Dasa (DASA3) nos últimos 3 meses, consumindo dados da API brapi.dev.

## Funcionalidades

- Interface web responsiva com formulário de seleção
- Gráfico interativo mostrando a evolução dos preços
- Dados históricos dos últimos 3 meses
- Visualização de dados brutos em JSON
- Backend Flask para contornar problemas de CORS

## Estrutura do Projeto

```
stock-viewer/
├── stock-api/                 # Aplicação Flask (backend + frontend)
│   ├── src/
│   │   ├── static/           # Arquivos frontend (HTML, CSS, JS)
│   │   │   ├── index.html
│   │   │   ├── style.css
│   │   │   └── script.js
│   │   ├── routes/
│   │   │   ├── stock.py      # Rota para buscar dados de ações
│   │   │   └── user.py
│   │   ├── models/
│   │   └── main.py           # Arquivo principal do Flask
│   ├── venv/                 # Ambiente virtual Python
│   └── requirements.txt
├── index.html                # Versão standalone (opcional)
├── style.css                 # Versão standalone (opcional)
├── script.js                 # Versão standalone (opcional)
└── README.md                 # Este arquivo
```

## Configuração

### 1. Obter Token da API

1. Acesse [https://brapi.dev/dashboard](https://brapi.dev/dashboard)
2. Crie uma conta gratuita
3. Obtenha seu token de API na seção "Chaves de API"

### 2. Configurar o Token

Edite o arquivo `stock-api/src/routes/stock.py` e substitua `SEU_TOKEN_AQUI` pelo seu token real:

```python
API_TOKEN = 'seu_token_real_aqui'
```

## Como Executar

### Opção 1: Aplicação Flask Completa (Recomendado)

1. Navegue até o diretório da aplicação Flask:
```bash
cd stock-viewer/stock-api
```

2. Ative o ambiente virtual:

   **Windows (Command Prompt):**
   ```bash
venv\Scripts\activate
   ```

   **Windows (PowerShell):**
   ```powershell
venv\Scripts\Activate.ps1
   ```

   **Linux/macOS:**
   ```bash
source venv/bin/activate
   ```

3. Instale as dependências (se ainda não o fez):
```bash
pip install -r requirements.txt
```

4. Execute a aplicação:
```bash
python src/main.py
```

5. Acesse no navegador: `http://localhost:5000`

### Opção 2: Versão Standalone (Requer configuração adicional de CORS)

1. Abra o arquivo `script.js` na raiz do projeto
2. Substitua `SEU_TOKEN_AQUI` pelo seu token real
3. Abra `index.html` em um navegador web

**Nota:** A versão standalone pode ter problemas de CORS. Use a aplicação Flask para melhor experiência.

## Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Gráficos:** Chart.js
- **Backend:** Flask (Python)
- **API:** brapi.dev (dados da bolsa brasileira)
- **Bibliotecas Python:** Flask, Flask-CORS, Requests

## Funcionalidades da Interface

1. **Seleção de Ação:** Dropdown para escolher entre Mater Dei (MATD3) e Dasa (DASA3)
2. **Botão "Mostrar Evolução":** Busca e exibe os dados da ação selecionada
3. **Gráfico Interativo:** Mostra a evolução do preço de fechamento nos últimos 3 meses
4. **Dados Brutos:** Exibe o JSON completo retornado pela API para análise detalhada

## API Utilizada

A aplicação utiliza a API brapi.dev, que fornece:
- Dados históricos de preços (OHLCV)
- Informações fundamentalistas
- Dados de dividendos
- Cobertura completa da B3 (Bolsa brasileira)

### Endpoint utilizado:
```
GET https://brapi.dev/api/quote/{ticker}?range=3mo&interval=1d&token={token}
```

## Troubleshooting

### Problema: "Nenhum dado disponível"
- Verifique se o token da API foi configurado corretamente
- Confirme se o token está válido no dashboard da brapi.dev
- Verifique a conexão com a internet

### Problema: Erro de CORS
- Use a aplicação Flask em vez da versão standalone
- Certifique-se de que o Flask está rodando na porta 5000

### Problema: Gráfico não aparece
- Verifique se o Chart.js está carregando corretamente
- Confirme se há dados históricos disponíveis para a ação

## Próximos Passos

Para melhorar a aplicação, você pode:
1. Adicionar mais ações ao dropdown
2. Implementar diferentes períodos de tempo (1 mês, 6 meses, 1 ano)
3. Adicionar indicadores técnicos (médias móveis, RSI, etc.)
4. Implementar cache para melhorar performance
5. Adicionar autenticação de usuário
6. Criar dashboard com múltiplas ações

## Licença

Este projeto é fornecido como exemplo educacional. Use por sua própria conta e risco.




## Deploy com Docker

Para facilitar o deploy da aplicação, você pode usar Docker e Docker Compose.

### Pré-requisitos

Certifique-se de ter o [Docker](https://docs.docker.com/get-docker/) e [Docker Compose](https://docs.docker.com/compose/install/) instalados em sua máquina.

### Como Instanciar

1.  **Navegue até o diretório raiz do projeto `stock-viewer`:**
    ```bash
    cd stock-viewer
    ```

2.  **Configure o Token da API:**
    Edite o arquivo `stock-api/src/routes/stock.py` e substitua `SEU_TOKEN_AQUI` pelo seu token real da brapi.dev.

3.  **Construa e execute os containers:**
    No diretório `stock-viewer`, execute o seguinte comando:
    ```bash
    docker-compose up --build -d
    ```
    - `--build`: Reconstrói as imagens Docker. Use isso na primeira vez ou sempre que fizer alterações no código.
    - `-d`: Executa os containers em modo detached (em segundo plano).

4.  **Acesse a aplicação:**
    Abra seu navegador e acesse `http://localhost:5000`.

### Comandos Úteis do Docker Compose

-   **Parar os containers:**
    ```bash
    docker-compose down
    ```

-   **Visualizar logs:**
    ```bash
    docker-compose logs -f
    ```

-   **Reconstruir e reiniciar (após alterações no código):**
    ```bash
    docker-compose up --build -d --force-recreate
    ```

### Estrutura do Docker

-   **Dockerfile:** Localizado em `stock-api/Dockerfile`, define como a imagem Docker da aplicação Flask é construída.
-   **.dockerignore:** Localizado em `stock-api/.dockerignore`, especifica arquivos e diretórios a serem ignorados durante a construção da imagem Docker.
-   **docker-compose.yml:** Localizado na raiz do projeto `stock-viewer`, orquestra a construção e execução do serviço `stock-viewer`.

### Persistência de Dados

O `docker-compose.yml` configura um volume para persistir o banco de dados SQLite (`app.db`) no diretório `./data` do seu host, garantindo que os dados não sejam perdidos ao recriar os containers.


