/**
 * PROJETO ALVO - Validação de Formulário
 * Validação simples com avisos ao usuário
 */

// Aguardar o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formCadastro');
    
    if (form) {
        // Validar quando tentar enviar
        form.addEventListener('submit', validarFormulario);
        
        // Adicionar máscaras
        aplicarMascaras();
    }
});

// Função principal de validação
function validarFormulario(e) {
    e.preventDefault();
    
    // Limpar erros anteriores
    limparErros();
    
    let valido = true;
    
    // Validar cada campo
    const nome = document.getElementById('nome');
    if (nome.value.trim().length < 3) {
        mostrarErro(nome, 'Nome deve ter pelo menos 3 caracteres');
        valido = false;
    }
    
    const email = document.getElementById('email');
    if (!validarEmail(email.value)) {
        mostrarErro(email, 'Digite um e-mail válido');
        valido = false;
    }
    
    const cpf = document.getElementById('cpf');
    if (!validarCPF(cpf.value)) {
        mostrarErro(cpf, 'CPF inválido');
        valido = false;
    }
    
    const telefone = document.getElementById('telefone');
    if (telefone.value.replace(/\D/g, '').length !== 11) {
        mostrarErro(telefone, 'Telefone deve ter 11 dígitos');
        valido = false;
    }
    
    const nascimento = document.getElementById('nascimento');
    if (!validarIdade(nascimento.value)) {
        mostrarErro(nascimento, 'Você deve ter pelo menos 18 anos');
        valido = false;
    }
    
    const cep = document.getElementById('cep');
    if (cep.value.replace(/\D/g, '').length !== 8) {
        mostrarErro(cep, 'CEP deve ter 8 dígitos');
        valido = false;
    }
    
    const mensagem = document.getElementById('mensagem');
    if (mensagem.value.trim().length < 20) {
        mostrarErro(mensagem, 'Mensagem deve ter pelo menos 20 caracteres');
        valido = false;
    }
    
    const termos = document.getElementById('termos');
    if (!termos.checked) {
        mostrarErro(termos, 'Você deve aceitar os termos');
        valido = false;
    }
    
    // Se tudo válido, mostrar sucesso
    if (valido) {
        alert('Cadastro enviado com sucesso! Entraremos em contato em até 48 horas.');
        form.reset();
    } else {
        alert('Por favor, corrija os erros no formulário');
    }
}

// Validar formato de e-mail
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validar CPF
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    
    if (cpf.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false;
    
    // Validar dígitos verificadores
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let resto = 11 - (soma % 11);
    let digito1 = resto >= 10 ? 0 : resto;
    
    if (digito1 !== parseInt(cpf.charAt(9))) return false;
    
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    resto = 11 - (soma % 11);
    let digito2 = resto >= 10 ? 0 : resto;
    
    return digito2 === parseInt(cpf.charAt(10));
}

// Validar idade mínima
function validarIdade(data) {
    const hoje = new Date();
    const nascimento = new Date(data);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }
    
    return idade >= 18;
}

// Aplicar máscaras nos campos
function aplicarMascaras() {
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');
    const cepInput = document.getElementById('cep');
    
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
            valor = valor.replace(/(\d{3})(\d{2})$/, '$1-$2');
            e.target.value = valor;
        });
    }
    
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = valor;
        });
    }
    
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = valor;
        });
    }
}

// Mostrar mensagem de erro
function mostrarErro(campo, mensagem) {
    campo.style.borderColor = 'red';
    
    const erro = document.createElement('span');
    erro.className = 'erro-validacao';
    erro.style.color = 'red';
    erro.style.fontSize = '14px';
    erro.textContent = mensagem;
    
    campo.parentNode.insertBefore(erro, campo.nextSibling);
}

// Limpar mensagens de erro
function limparErros() {
    const erros = document.querySelectorAll('.erro-validacao');
    erros.forEach(erro => erro.remove());
    
    const campos = document.querySelectorAll('input, select, textarea');
    campos.forEach(campo => {
        campo.style.borderColor = '';
    });
}