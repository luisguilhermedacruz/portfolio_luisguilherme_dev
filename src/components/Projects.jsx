import { useState } from "react";
import { useTranslation } from "react-i18next";
import style from "../styles/Projects.module.css";
import SectionTitle from "./SectionTitle";
import { PROJECT_LINKS } from "../data/links";

const Projects = () => {
  const { t } = useTranslation();

  /*
    useState guarda QUAL projeto está aberto.
    0 = o primeiro já começa aberto (como no Figma).
    null = nenhum aberto.
  */
  const [openIndex, setOpenIndex] = useState(0);

  // returnObjects: true => pega a LISTA de projetos do JSON, não um texto
  const items = t("projects.items", { returnObjects: true });

  // Enquanto o JSON ainda está carregando, items não é uma lista
  if (!Array.isArray(items)) return null;

  const toggle = (index) => {
    // Clicou no que já estava aberto? Fecha. Senão, abre o clicado.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="projects" className={style.projects_container}>
      <div className={style.title_area}>
        <SectionTitle ghost={t("projects.ghost")} title={t("projects.title")} />
      </div>

      <ul className={style.list}>
        {items.map((project, index) => {
          const isOpen = openIndex === index;
          const link = PROJECT_LINKS[index];
          // padStart: 1 vira "01", 2 vira "02"...
          const number = String(index + 1).padStart(2, "0");

          return (
            <li
              key={project.name}
              className={`${style.item} ${isOpen ? style.open : ""}`}
            >
              {/* button: dá para abrir com mouse E com teclado (acessível) */}
              <button
                className={style.header}
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                <span className={style.number}>{number}</span>
                <span className={style.name}>{project.name}</span>
              </button>

              {isOpen && (
                <div className={style.body}>
                  <div>
                    <p className={style.description}>{project.description}</p>
                    <ul className={style.tags}>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  {link ? (
                    <a
                      href={link}
                      target="_blank" // abre em outra aba
                      rel="noreferrer" // segurança ao abrir outra aba
                      className={style.view_button}
                    >
                      {t("projects.view")}
                    </a>
                  ) : (
                    <span className={`${style.view_button} ${style.disabled}`}>
                      {t("projects.soon")}
                    </span>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Projects;
