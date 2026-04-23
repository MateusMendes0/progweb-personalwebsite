const ELEMENTO_RAIZ = document.documentElement;
const BOTAO_ALTERNAR = document.getElementById('alternar-tema');
const ARMAZENAMENTO_CHAVE = 'preferencia-tema';

// Função para aplicar o tema baseado na escolha
function aplicarTema(tema) {
    if (tema === 'escuro') {
        // Compatibilidade Tailwind
        ELEMENTO_RAIZ.classList.add('dark');
        // Compatibilidade Bootstrap 5.3+
        ELEMENTO_RAIZ.setAttribute('data-bs-theme', 'dark');
        localStorage.setItem(ARMAZENAMENTO_CHAVE, 'escuro');
    } else {
        ELEMENTO_RAIZ.classList.remove('dark');
        ELEMENTO_RAIZ.setAttribute('data-bs-theme', 'light');
        localStorage.setItem(ARMAZENAMENTO_CHAVE, 'claro');
    }
    
    atualizarIcone(tema);
}

function atualizarIcone(tema) {
    const icone = document.getElementById('icone-tema');
    if (!icone) return;

    if (tema === 'escuro') {
        icone.classList.remove('fa-moon', 'bi-moon-stars-fill');
        icone.classList.add('fa-sun', 'bi-sun-fill');
    } else {
        icone.classList.remove('fa-sun', 'bi-sun-fill');
        icone.classList.add('fa-moon', 'bi-moon-stars-fill');
    }
}

const temaSalvo = localStorage.getItem(ARMAZENAMENTO_CHAVE);
const temaPreferidoSistema = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
const temaInicial = temaSalvo || temaPreferidoSistema;

aplicarTema(temaInicial);

document.addEventListener('DOMContentLoaded', () => {
    const botao = document.getElementById('alternar-tema');
    if (botao) {
        botao.addEventListener('click', () => {
            const temaAtual = ELEMENTO_RAIZ.getAttribute('data-bs-theme') === 'dark' || ELEMENTO_RAIZ.classList.contains('dark') ? 'escuro' : 'claro';
            aplicarTema(temaAtual === 'escuro' ? 'claro' : 'escuro');
        });
    }
});
