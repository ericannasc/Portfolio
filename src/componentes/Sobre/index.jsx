import estilos from './Sobre.module.css';
import Image from 'next/image';
import Link from 'next/link';
import HTML from '../../../public/logos-tech/html-5.png';
import CSS from '../../../public/logos-tech/css-3.png';
import JavaScript from '../../../public/logos-tech/js.png';
import ReactLogo from '../../../public/logos-tech/React.png';
import Nodejs from '../../../public/logos-tech/nodejs.png';
import Mysql from '../../../public/logos-tech/mysql.png';
import Python from '../../../public/logos-tech/python.png';
import Java from '../../../public/logos-tech/java.png';
import Git from '../../../public/logos-tech/git.png';
import GitHub from '../../../public/logos-tech/github.png';
import Postman from '../../../public/logos-tech/postman.png';
import Trello from '../../../public/logos-tech/trello.png';
 
export default function Sobre() {
    return (
        <div id="sobre" className={estilos.cor}>
            <section className={estilos.container}>
                <h1> Habilidades em Desenvolvimento </h1>
                <p>Tecnologias e práticas que venho aprimorando para evoluir como desenvolvedora Full Stack</p>
                <div className={estilos.tecnologias}>
                    <Image src={HTML} alt="Logo HTML5" title="HTML5"/>
                    <Image src={CSS} alt="Logo CSS3" title="CSS3"/>
                    <Image src={JavaScript} alt="Logo JavaScript" title="JavaScript"/>
                    <Image src={ReactLogo} alt="Logo React" title="React"/>
                    <Image src={Nodejs} alt="Logo Node.js" title="Node.js"/>
                    <Image src={Mysql} alt="Logo MySQL" title="MySQL"/>
                    <Image src={Python} alt="Logo Python" title="Python"/>
                    <Image src={Java} alt="Logo Java" title="Java"/>
                    <Image src={Git} alt="Logo Git" title="Git"/>
                    <Image src={GitHub} alt="Logo GitHub" title="GitHub"/>
                    <Image src={Postman} alt="Logo Postman" title="Postman"/>
                    <Image src={Trello} alt="Logo Trello" title="Trello"/>
                </div>
            </section>
        </div>
    );
}