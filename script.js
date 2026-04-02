// ==================== FOOTER INTELIGENTE ====================
const footer = document.querySelector(".footer");

function verificarFooter() {
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    if (scrollPercent > 80) {
        footer.classList.add("visible");
    } else {
        footer.classList.remove("visible");
    }
}

window.addEventListener("scroll", verificarFooter);

// ==================== MENU MOBILE ====================
const menuIcon = document.getElementById("menu-icon");
const menu = document.getElementById("menu");

menuIcon.addEventListener("click", () => {
    menu.classList.toggle("active");
});

// Fechar menu ao clicar em um link
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// ==================== CARRINHO ====================
let cart = [];
const cartCount = document.getElementById("cart-count");
const cartBtn = document.getElementById("cart-btn");

// Carregar carrinho do localStorage
function carregarCarrinho() {
    const cartSalvo = localStorage.getItem("cart");
    if (cartSalvo) {
        cart = JSON.parse(cartSalvo);
        atualizarCartCount();
    }
}

function adicionarCarrinho(button, produto, preco) {
    cart.push({ produto, preco, id: Date.now() });
    salvarCarrinho();
    
    // Animação do botão
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="bx bx-check"></i> Adicionado!';
    button.style.background = '#4ecdc4';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = 'var(--primary-color)';
    }, 2000);
    
    mostrarNotificacao(`${produto} adicionado ao carrinho`);
}

function salvarCarrinho() {
    localStorage.setItem("cart", JSON.stringify(cart));
    atualizarCartCount();
}

function atualizarCartCount() {
    cartCount.textContent = cart.length;
}

function mostrarNotificacao(produto, cor = "#4ecdc4") {
    const notif = document.createElement("div");
    notif.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${cor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = `✓ ${produto}`;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 2000);
}

// ==================== CARRINHO BTN ====================
cartBtn.addEventListener("click", () => {
    abrirModalCarrinho();
});

function abrirModalCarrinho() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    
    // Fechar modal anterior se existir
    const modalExistente = document.getElementById("cart-modal");
    if (modalExistente) {
        modalExistente.remove();
    }
    
    // Criar modal
    const modal = document.createElement("div");
    modal.id = "cart-modal";
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
        animation: fadeIn 0.3s ease;
    `;
    
    let total = 0;
    let conteudo = '<div style="background: white; border-radius: 12px; padding: 2rem; max-width: 500px; max-height: 80vh; overflow-y: auto; box-shadow: 0 10px 40px rgba(0,0,0,0.3);">';
    conteudo += '<h2 style="color: #44444E; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem;"><i class="bx bx-cart-alt"></i> Meu Carrinho</h2>';
    conteudo += '<div style="max-height: 400px; overflow-y: auto; margin-bottom: 1.5rem;">';
    
    cart.forEach((item, index) => {
        total += item.preco;
        conteudo += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #f9f9f9; border-radius: 8px; margin-bottom: 0.8rem; border-left: 4px solid #ED985F;">
                <div style="flex: 1;">
                    <p style="margin: 0; font-weight: 600; color: #333;">${item.produto}</p>
                    <p style="margin: 0.3rem 0 0 0; color: #ED985F; font-weight: bold;">R$ ${item.preco.toFixed(2)}</p>
                </div>
                <button onclick="removerDoCarrinho(${item.id})" style="background: #ff6b6b; color: white; border: none; padding: 0.6rem 0.8rem; border-radius: 6px; cursor: pointer; font-size: 0.9rem; transition: all 0.3s; display: flex; align-items: center; gap: 0.3rem;">
                    <i class="bx bx-trash"></i> Remover
                </button>
            </div>
        `;
    });
    
    conteudo += '</div>';
    conteudo += `<div style="border-top: 2px solid #eee; padding-top: 1rem; margin-bottom: 1.5rem;">
        <p style="margin: 0; font-size: 1.3rem; color: #44444E; font-weight: bold;">
            Total: <span style="color: #ED985F;">R$ ${total.toFixed(2)}</span>
        </p>
    </div>`;
    
    conteudo += `
        <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
            <button onclick="document.getElementById('cart-modal').remove()" style="flex: 1; background: #ddd; color: #333; border: none; padding: 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                Continuar Comprando
            </button>
            <button onclick="finalizarCompra(${total})" style="flex: 1; background: #ED985F; color: white; border: none; padding: 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
                Finalizar Compra
            </button>
        </div>
        <button onclick="limparCarrinho()" style="width: 100%; background: #ff6b6b; color: white; border: none; padding: 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; transition: all 0.3s;">
            <i class="bx bx-trash"></i> Remover Todos os Itens
        </button>
    `;
    conteudo += '</div>';
    
    modal.innerHTML = conteudo;
    document.body.appendChild(modal);
    
    // Fechar ao clicar fora
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function removerDoCarrinho(id) {
    cart = cart.filter(item => item.id !== id);
    salvarCarrinho();
    mostrarNotificacao("Produto removido do carrinho", "#ff6b6b");
    abrirModalCarrinho();
}

function finalizarCompra(total) {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    
    let mensagem = "🛍️ RESUMO DA COMPRA:\n\n";
    cart.forEach((item, index) => {
        mensagem += `${index + 1}. ${item.produto} - R$ ${item.preco.toFixed(2)}\n`;
    });
    mensagem += `\n💰 TOTAL: R$ ${total.toFixed(2)}\n\nObrigado pela compra!`;
    
    alert(mensagem);
    cart = [];
    salvarCarrinho();
    
    const modal = document.getElementById("cart-modal");
    if (modal) {
        modal.remove();
    }
}

function limparCarrinho() {
    if (confirm("Tem certeza que deseja remover TODOS os itens do carrinho?")) {
        cart = [];
        salvarCarrinho();
        mostrarNotificacao("Carrinho limpo com sucesso!", "#ff6b6b");
        
        const modal = document.getElementById("cart-modal");
        if (modal) {
            modal.remove();
        }
    }
}

// ==================== ANIMAÇÕES ====================
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ==================== SCROLL ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== MARCAR LINK ATIVO ====================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Carregar carrinho ao iniciar
carregarCarrinho();