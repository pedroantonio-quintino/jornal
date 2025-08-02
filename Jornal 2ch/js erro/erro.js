// script.js

// Adicionado JavaScript para lidar com o envio do formulário e exibir mensagens
const form = document.querySelector('form');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Impede o envio padrão do formulário e o redirecionamento

    const formData = new FormData(form);
    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
            headers: {
                'Accept': 'application/json' // Solicita resposta JSON do Formspree
            }
        });

        if (response.ok) {
            form.reset(); // Limpa o formulário
            successMessage.textContent = 'Seu relato foi enviado com sucesso! Agradecemos sua colaboração.';
            successMessage.style.display = 'block';
            errorMessage.style.display = 'none';
            // Esconde a mensagem de sucesso após 5 segundos
            setTimeout(() => { successMessage.style.display = 'none'; }, 5000); 
        } else {
            const data = await response.json();
            if (data.errors) {
                errorMessage.textContent = 'Houve um erro no envio: ' + data.errors.map(err => err.message).join(', ');
            } else {
                errorMessage.textContent = 'Ocorreu um erro ao enviar seu relato. Por favor, tente novamente.';
            }
            errorMessage.style.display = 'block';
            successMessage.style.display = 'none';
            // Esconde a mensagem de erro após 5 segundos
            setTimeout(() => { errorMessage.style.display = 'none'; }, 5000);
        }
    } catch (error) {
        errorMessage.textContent = 'Não foi possível conectar ao servidor. Verifique sua conexão ou tente novamente mais tarde.';
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
        // Esconde a mensagem de erro após 5 segundos
        setTimeout(() => { errorMessage.style.display = 'none'; }, 5000);
    }
});