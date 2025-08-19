// script.js

document.addEventListener('DOMContentLoaded', function() {

    // --- ROLAGEM SUAVE PARA LINKS ÂNCORA ---
    
    // 1. Seleciona todos os links que começam com '#'
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    // 2. Itera sobre cada link encontrado
    smoothScrollLinks.forEach(link => {
        
        // 3. Adiciona um "escutador" de evento de clique a cada link
        link.addEventListener('click', function(e) {
            
            // 4. Previne o comportamento padrão do link (o salto brusco)
            e.preventDefault();
            
            // 5. Pega o ID do destino do link (ex: '#contato')
            const targetId = this.getAttribute('href');
            
            // 6. Encontra o elemento na página com o ID correspondente
            const targetElement = document.querySelector(targetId);
            
            // 7. Se o elemento existir, rola a página suavemente até ele
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth', // A mágica da animação suave!
                    block: 'start'      // Alinha o topo do elemento ao topo da tela
                });
            }
        });
    });

    // --- SIMULAÇÃO DE ENVIO DO FORMULÁRIO ---

    // 1. Seleciona o formulário pelo ID
    const contactForm = document.getElementById('contact-form');

    // 2. Adiciona um "escutador" para o evento de 'submit' (envio)
    contactForm.addEventListener('submit', function(e) {
        
        // 3. Previne o comportamento padrão do formulário (que é recarregar a página)
        e.preventDefault();

        // 4. Exibe uma mensagem no console do navegador para confirmar o envio
        console.log('Formulário enviado! (Simulação)');

        // Opcional: Você pode limpar os campos do formulário após o envio
        contactForm.reset();

        // Em um projeto real, aqui você enviaria os dados para um servidor
        alert('Obrigado pela sua mensagem! Demonstração agendada. (Esta é uma simulação)');
    });

});