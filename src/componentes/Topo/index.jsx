import React from "react";
import estilos from "./Topo.module.css";
import Link from "next/link";

export default function Topo() {
    return (
        <div className={estilos.cor}>
            <header className={estilos.container}>
                <h1><Link href="/">ÉRICA NASCIMENTO <span>| Portfólio</span></Link></h1>
                <nav className={estilos.navegacao}>
                    <ul>
                       <li><Link href="">Início</Link></li>
                        <li><Link href="#sobre">Sobre</Link></li>
                        <li><Link href="#projetos">Projetos</Link></li>
                        <li><Link href="#contato">Contato</Link></li>
                        <li><Link href="/curriculo_EricaNascimento.pdf" target="_blank">Curriculo</Link></li>
                    </ul>
                </nav>
            </header>
        </div>
    );
}