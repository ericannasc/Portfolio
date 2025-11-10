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
                <div className={estilos.quemsou}>
                    <div className={estilos.apresentacao}>
                        <h1> Érica Nascimento</h1>
                        <h2> Desenvolvedora FullStack & QA </h2>
                        <p> Olá! Eu sou Érica Nascimento, desenvolvedora Full Stack e QA, formada em Tecnologia em Sistemas de Computação pela UFF.</p>
                        <p> Tenho paixão por transformar ideias em soluções funcionais, aliando código limpo, usabilidade e qualidade de software.</p>
                        <p> Minha experiência como Instrutora de Informática fortaleceu minhas habilidades de comunicação e aprendizado contínuo, o que levo comigo em cada novo desafio.</p>
                        <p> Atualmente, estou em busca de oportunidades na área de desenvolvimento e qualidade, onde possa continuar evoluindo e aplicando meus conhecimentos na prática.</p>
                    </div>
                    <div className={estilos.redes}>
                        <Link href="https://www.linkedin.com/in/%C3%A9rica-nascimento-3a5000334/" target="_blank"> LinkedIn </Link>
                        <Link href="https://github.com/ericannasc" target="_blank"> GitHub </Link>
                        <Link href="mailto:ericanasciimento03@gmail.com" target="_blank"> E-mail </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}