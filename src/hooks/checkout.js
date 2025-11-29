import { fetchApi } from './api.js';
import { formatMoney, cartState } from './script.js';

const items = cartState.get();
const summaryList = document.getElementById('checkout-summary');
const form = document.getElementById('checkout-form');

// 1. Renderizar resumo
if (items.length === 0) {
    alert("Carrinho vazio!");
    window.location.href = 'index.html';
}

let total = 0;
summaryList.innerHTML = items.map(item => {
    const sub = item.preco * item.qty;
    total += sub;
    return `
        <li class="list-group-item d-flex justify-content-between lh-sm">
            <div>
                <h6 class="my-0">${item.titulo}</h6>
                <small class="text-muted">Qtd: ${item.qty}</small>
            </div>
            <span class="text-muted">${formatMoney(sub)}</span>
        </li>
    `;
}).join('');

document.getElementById('checkout-total').innerText = formatMoney(total);
document.getElementById('checkout-count').innerText = items.reduce((a,b) => a+b.qty, 0);

// 2. Enviar Pedido
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const pedido = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        itens: items.map(i => ({ id: i.id, qtd: i.qty, preco: Number(i.preco) }))
    };

    try {
        const res = await fetchApi('/pedidos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pedido)
        });

        alert(`Pedido #${res.pedidoId} realizado com sucesso!`);
        cartState.clear();
        window.location.href = 'index.html';
        
    } catch (error) {
        alert("Erro ao fechar pedido: " + error.message);
    }
});