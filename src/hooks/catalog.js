import { fetchApi } from './api.js';
import { formatMoney, cartState } from './script.js';

const grid = document.getElementById('catalog-grid');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');
const btnRefresh = document.getElementById('refresh-products');

async function loadProducts(filters = {}) {
    grid.innerHTML = '<div class="text-center w-100">Carregando...</div>';
    
    // Monta Query String (?busca=x&categoria=y)
    const params = new URLSearchParams(filters).toString();
    
    try {
        const products = await fetchApi(`/produtos?${params}`);
        
        if (products.length === 0) {
            document.getElementById('catalog-empty').classList.remove('d-none');
            grid.innerHTML = '';
            return;
        }

        document.getElementById('catalog-empty').classList.add('d-none');
        grid.innerHTML = products.map(p => `
            <div class="col-md-3">
                <div class="card h-100 shadow-sm">
                    <img src="${p.imagemUrl}" class="card-img-top p-3" style="height:200px; object-fit:contain" alt="${p.titulo}">
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title text-truncate">${p.titulo}</h6>
                        <p class="card-text text-success fw-bold">${formatMoney(p.preco)}</p>
                        <small class="text-muted mb-2">Estoque: ${p.estoque}</small>
                        <div class="mt-auto d-flex gap-2">
                            <a href="product.html?id=${p.id}" class="btn btn-outline-secondary btn-sm w-50">Detalhes</a>
                            <button onclick="addToCart(${p.id}, '${p.titulo}', ${p.preco}, '${p.imagemUrl}')" 
                                    class="btn btn-primary btn-sm w-50" 
                                    ${p.estoque <= 0 ? 'disabled' : ''}>
                                ${p.estoque > 0 ? 'Comprar' : 'Esgotado'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Preencher select de categorias (dinâmico baseado nos produtos trazidos)
        if(!filters.categoria) populateCategories(products);

    } catch (error) {
        grid.innerHTML = `<div class="alert alert-danger">Erro ao carregar produtos.</div>`;
    }
}

// Função global para o botão comprar funcionar no HTML injetado
window.addToCart = (id, titulo, preco, imagem) => {
    cartState.add({ id, titulo, preco, imagemUrl: imagem }, 1);
    alert('Produto adicionado!');
};

function populateCategories(products) {
    const categories = [...new Set(products.map(p => p.categoria))];
    // Mantém a primeira opção e adiciona as outras
    categorySelect.innerHTML = '<option value="">Todas as Categorias</option>' + 
        categories.map(c => `<option value="${c}">${c}</option>`).join('');
}

// Event Listeners
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loadProducts({ busca: searchInput.value, categoria: categorySelect.value });
});

categorySelect.addEventListener('change', () => {
    loadProducts({ busca: searchInput.value, categoria: categorySelect.value });
});

btnRefresh.addEventListener('click', () => {
    searchInput.value = '';
    categorySelect.value = '';
    loadProducts();
});

// Inicialização
loadProducts();