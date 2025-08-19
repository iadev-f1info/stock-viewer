from flask import Blueprint, jsonify, request
import requests
from flask_cors import cross_origin

stock_bp = Blueprint('stock', __name__)

@stock_bp.route('/stock/<ticker>', methods=['GET'])
@cross_origin()
def get_stock_data(ticker):
    """
    Busca dados de ações da API brapi.dev
    """
    try:
        # Token da API - em produção, isso deveria vir de variáveis de ambiente
        API_TOKEN = '7uHD5i38ByAajxJBP7HtWe'  # Substitua pelo token real
        
        # Parâmetros da requisição
        range_param = request.args.get('range', '3mo')
        interval_param = request.args.get('interval', '1d')
        
        # URL da API brapi.dev
        api_url = f'https://brapi.dev/api/quote/{ticker}'
        params = {
            'token': API_TOKEN,
            'range': range_param,
            'interval': interval_param
        }
        
        # Fazer requisição para a API
        response = requests.get(api_url, params=params)
        
        if response.status_code == 200:
            data = response.json()
            return jsonify(data)
        else:
            return jsonify({
                'error': 'Erro ao buscar dados da API',
                'status_code': response.status_code
            }), response.status_code
            
    except Exception as e:
        return jsonify({
            'error': 'Erro interno do servidor',
            'message': str(e)
        }), 500

