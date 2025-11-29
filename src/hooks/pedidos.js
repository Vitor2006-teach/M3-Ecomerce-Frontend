import { fetchApi } from './api.js';
import { formatMoney } from './script.js';

const form = document.getElementById('search-orders-form');
const list = document.getElementById('orders-list');
const noOrders = document.getElementById('no-orders-found');
const title = document.getElementById('orders-title');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('client-email').value;

    try {
        const pedidos = await fetchApi(`/pedidos/${email}`);
        
        list.innerHTML = '';
        if (pedidos.length === 0) {
            noOrders.classList.remove('d-none');
            title.classList.add('d-none');
            return;
        }

        noOrders.classList.add('d-none');
        title.classList.remove('d-none');

        list.innerHTML = pedidos.map(p => `
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#order-${p.id}">
                        Pedido #${p.id} - ${new Date(p.dataPedido).toLocaleDateString()} - Total: ${formatMoney(p.total)}
                    </button>
                </h2>
                <div id="order-${p.id}" class="accordion-collapse collapse">
                    <div class="accordion-body">
                        <ul class="list-group">
                            ${p.itens.map(i => `
                                <li class="list-group-item d-flex justify-content-between align-items-center">
                                    ${i.produto.titulo}
                                    <span class="badge bg-primary rounded-pill">${i.quantidade} un</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `).join('');

    } catch (error) {
        alert("Erro ao buscar pedidos.");
    }
});