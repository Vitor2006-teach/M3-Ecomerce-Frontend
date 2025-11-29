import { fetchApi } from './api.js';
import { formatMoney, cartState } from './script.js';

const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

async function loadDetail() {
    if (!productId) {
        alert('Produto não especificado');
        window.location.href = 'index.html';
        return;
    }

    try {
        const p = await fetchApi(`/produtos/${productId}`);
        
        document.getElementById('product-image').src = p.imagemUrl;
        document.getElementById('product-title').innerText = p.titulo;
        document.getElementById('product-category').innerText = p.categoria;
        document.getElementById('product-description').innerText = p.descricao || 'Sem descrição.';
        document.getElementById('product-price').innerText = formatMoney(p.preco);
        document.getElementById('product-stock').innerText = p.estoque;

        const btnAdd = document.getElementById('product-add');
        const qtyInput = document.getElementById('product-qty');

        if (p.estoque <= 0) {
            btnAdd.disabled = true;
            btnAdd.innerText = "Esgotado";
        }

        btnAdd.addEventListener('click', () => {
            const qtd = parseInt(qtyInput.value);
            if (qtd > p.estoque) {
                alert('Quantidade indisponível no estoque!');
                return;
            }
            cartState.add(p, qtd);
            document.getElementById('product-message').innerText = "Produto adicionado ao carrinho com sucesso!";
            document.getElementById('product-message').className = "mt-3 text-success";
        });

    } catch (error) {
        document.body.innerHTML = '<h3 class="text-center mt-5">Produto não encontrado :(</h3>';
    }
}

loadDetail();