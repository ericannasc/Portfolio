import estilos from "./Inicio.module.css";
import Image from 'next/image';
import Perfil from "../../../public/Perfil.jpeg";
import Link from "next/link";

export default function Inicio(){
    return (
        <div id="inicio" className={estilos.cor}>
            <section className={estilos.container}>
                <div className={estilos.imagem}>
                    <Image src={Perfil} alt="Foto de perfil" title="Foto Érica Nascimento"/>
                </div>
                <div>
                    <div className={estilos.apresentacao}>
                        <h1> Érica Nascimento</h1>
                        <h2> Desenvolvedora FullStack & QA </h2>
                        <p> Sou uma profissional em <span className={estilos.destaque}>transição para a área de Desenvolvimento Front-end e Quality Assurance (QA)</span>. Tenho facilidade em aprender novas ferramentas, organização, visão analítica e forte senso de responsabilidade.</p>
                        <p> Busco criar soluções com qualidade, estratégia e experiência do usuário, aplicando boas práticas de engenharia de software, testes, versionamento e documentação.</p>
                        <p> Tenho experiência com HTML, CSS, JavaScript, React, além de conhecimentos em versionamento Git, testes exploratórios, critérios de aceitação, criação de casos de teste e validações funcionais.</p>
                        <p> Meu objetivo é atuar em ambientes que valorizem evolução contínua, colaboração e entrega de valor, unindo código limpo, usabilidade e melhores práticas de qualidade.</p>
                    </div>
                    <div className={estilos.redes}>
                        <Link href="https://www.linkedin.com/in/%C3%A9rica-nascimento-3a5000334/" target="_blank" title="LinkedIn"> LinkedIn </Link>
                        <Link href="https://github.com/ericannasc" target="_blank" title="GitHub"> GitHub </Link>
                        <Link href="mailto:ericanasciimento03@gmail.com" target="_blank" title="E-mail"> E-mail </Link>
                    </div>
                </div>
                
            </section>
        </div>
    );
} 