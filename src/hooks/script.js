// Utilitário para formatar dinheiro
export const formatMoney = (value) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

// Gerenciamento do Carrinho (Local Storage)
export const cartState = {
    get() {
        return JSON.parse(localStorage.getItem('cart')) || [];
    },
    add(product, qty) {
        const cart = this.get();
        const existing = cart.find(item => item.id === product.id);
        
        if (existing) {
            existing.qty += parseInt(qty);
        } else {
            cart.push({ ...product, qty: parseInt(qty) });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        this.updateBadge();
    },
    remove(id) {
        const cart = this.get().filter(item => item.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        this.updateBadge();
    },
    clear() {
        localStorage.removeItem('cart');
        this.updateBadge();
    },
    updateBadge() {
        const count = this.get().reduce((acc, item) => acc + item.qty, 0);
        const badge = document.getElementById('cart-count');
        if (badge) badge.innerText = count;
    }
};

// Inicializa o badge ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    cartState.updateBadge();
});