// Scroll suave para âncoras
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

// Interatividade dos cards de preço
const cards = document.querySelectorAll('.card-preco');
cards.forEach(card => {
    // Efeito de clique no card
    card.addEventListener('click', function(e) {
        // Não ativa se clicar no botão
        if (e.target.classList.contains('botao-card')) {
            return;
        }
        
        // Remove destaque de outros cards
        cards.forEach(c => c.classList.remove('selecionado'));
        
        // Adiciona destaque ao card clicado
        this.classList.add('selecionado');
        
        // Animação de pulso
        this.style.animation = 'pulse 0.3s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 300);
    });
    
    // Efeito de hover com som
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Funcionalidade dos botões dos cards
const botoesCard = document.querySelectorAll('.botao-card');
botoesCard.forEach((botao, index) => {
    botao.addEventListener('click', function(e) {
        e.stopPropagation(); // Previne o evento do card
        
        const card = this.closest('.card-preco');
        const nomePlano = card.querySelector('h4').textContent;
        const preco = card.querySelector('.valor').textContent;
        
        // Animação do botão
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // Scroll suave para o formulário
        const formSection = document.querySelector('#cadastro');
        if (formSection) {
            formSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Preenche o campo de nome com o plano selecionado (opcional)
            setTimeout(() => {
                const nomeInput = document.querySelector('#nome');
                if (nomeInput && !nomeInput.value) {
                    nomeInput.focus();
                }
            }, 500);
        }
        
        // Mostra mensagem (opcional)
        console.log(`Plano selecionado: ${nomePlano} - R$ ${preco}/mês`);
    });
});

// Animação de entrada dos cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Formulário
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const telefone = document.querySelector("#telefone").value.trim();

        if (!nome || !email) {
            alert("Por favor, preencha pelo menos nome e e-mail.");
            return;
        }

        const botao = form.querySelector("button");
        botao.textContent = "Enviando...";
        botao.disabled = true;

        try {
            const resposta = await fetch("http://localhost:3000/api/cadastrar", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({nome, email, telefone }),
            });
            
            if (resposta.ok) {
                alert("Cadastro realizado com sucesso! Em breve entraremos em contato.");
                form.reset();
            } else {
                alert("Erro ao enviar. Tente novamente mais tarde.");
            }
        } catch (erro) {
            console.error("Erro:", erro);
            alert("Falha na conexão. Verifique sua internet.");
        } finally {
            botao.textContent = "Cadastrar";
            botao.disabled = false;
        }
    });
}