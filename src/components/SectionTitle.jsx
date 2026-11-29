import style from "../styles/SectionTitle.module.css";

/*
  Componente reaproveitável: o título com o "texto fantasma" gigante atrás.
  Usamos em About, Projects, Skills e Contato. Escreve uma vez, usa 4 vezes.

  "Props" são as informações que passamos para o componente:
  <SectionTitle ghost="ABOUT ME" title="ABOUT ME" />
*/
const SectionTitle = ({ ghost, title }) => {
  return (
    <div className={style.wrapper}>
      {/* aria-hidden: leitores de tela ignoram o texto decorativo */}
      <span className={style.ghost} aria-hidden="true">
        {ghost}
      </span>
      <h2 className={style.title}>{title}</h2>
    </div>
  );
};

export default SectionTitle;
