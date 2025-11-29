import { formatMoney, cartState } from './script.js';

const tbody = document.getElementById('cart-body');
const totalEl = document.getElementById('cart-total');

function renderCart() {
    const items = cartState.get();
    
    if (items.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">Carrinho vazio</td></tr>';
        totalEl.innerText = "0,00";
        document.getElementById('checkout-btn').classList.add('disabled');
        return;
    }

    document.getElementById('checkout-btn').classList.remove('disabled');
    let total = 0;

    tbody.innerHTML = items.map(item => {
        const subtotal = item.preco * item.qty;
        total += subtotal;
        return `
            <tr>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${item.imagemUrl}" width="50" class="me-2">
                        ${item.titulo}
                    </div>
                </td>
                <td>${item.qty}</td>
                <td>${formatMoney(item.preco)}</td>
                <td>${formatMoney(subtotal)}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="removeItem(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    totalEl.innerText = formatMoney(total).replace('R$', ''); // Ajuste simples
}

window.removeItem = (id) => {
    cartState.remove(id);
    renderCart();
};

renderCart();