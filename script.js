document.addEventListener('DOMContentLoaded', () => {
    const stockForm = document.getElementById('stock-form');
    const stockSelect = document.getElementById('stock-select');
    const chartContainer = document.getElementById('stock-chart');
    const rawDataPre = document.getElementById('raw-data');

    let stockChart = null; // Para armazenar a instância do Chart.js

    stockForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const ticker = stockSelect.value;
        await fetchStockData(ticker);
    });

    async function fetchStockData(ticker) {
        // Substitua 'SEU_TOKEN_AQUI' pelo seu token real da brapi.dev
        const API_TOKEN = 'SEU_TOKEN_AQUI'; 
        const API_URL = `https://brapi.dev/api/quote/${ticker}?range=3mo&interval=1d&token=${API_TOKEN}`;

        try {
            const response = await fetch(API_URL);
            const data = await response.json();

            if (data.results && data.results.length > 0) {
                const stockData = data.results[0];
                const historicalData = stockData.historicalDataPrice;

                // Ordenar os dados por data
                historicalData.sort((a, b) => new Date(a.date) - new Date(b.date));

                const dates = historicalData.map(item => new Date(item.date).toLocaleDateString('pt-BR'));
                const prices = historicalData.map(item => item.close);

                renderChart(ticker, dates, prices);
                rawDataPre.textContent = JSON.stringify(data, null, 2);
            } else {
                alert('Não foi possível obter dados para esta ação. Verifique o ticker ou seu token de API.');
                rawDataPre.textContent = 'Nenhum dado disponível.';
            }
        } catch (error) {
            console.error('Erro ao buscar dados da API:', error);
            alert('Ocorreu um erro ao buscar os dados da ação. Por favor, tente novamente mais tarde.');
            rawDataPre.textContent = `Erro: ${error.message}`;
        }
    }

    function renderChart(ticker, dates, prices) {
        if (stockChart) {
            stockChart.destroy(); // Destruir o gráfico existente antes de criar um novo
        }

        stockChart = new Chart(chartContainer, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [{
                    label: `Preço de Fechamento (${ticker})`,
                    data: prices,
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Data'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Preço de Fechamento (R$)'
                        }
                    }
                }
            }
        });
    }

    // Carregar dados iniciais para Mater Dei ao carregar a página
    fetchStockData('MATD3');
});

