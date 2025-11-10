import estilos from './Rodape.module.css';

export default function Rodape() {
    return (
        <div>
            <footer className={estilos.rodape}>
                <p>© {new Date().getFullYear()} Érica Nascimento. Todos os direitos reservados.</p>
            </footer>
        </div>
    );
} 