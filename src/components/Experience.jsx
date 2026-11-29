import { useTranslation } from "react-i18next";
import style from "../styles/Experience.module.css";
import SectionTitle from "./SectionTitle";

const Experience = () => {
  const { t } = useTranslation();

  // returnObjects: true => pega as LISTAS do JSON (igual fizemos em Projects)
  const jobs = t("experience.items", { returnObjects: true });
  const education = t("experience.education", { returnObjects: true });

  // Enquanto os textos carregam, ainda não são listas
  if (!Array.isArray(jobs) || !Array.isArray(education)) return null;

  return (
    <section id="experience" className={style.experience_container}>
      <SectionTitle ghost={t("experience.ghost")} title={t("experience.title")} />

      <div className={style.columns}>
        {/* ---------- Coluna 1: experiência profissional ---------- */}
        <div>
          <h3 className={style.group_title}>{t("experience.work_title")}</h3>

          {/* <ol> = lista ORDENADA: a ordem importa (mais recente primeiro) */}
          <ol className={style.timeline}>
            {jobs.map((job) => (
              <li key={job.role + job.period} className={style.item}>
                <span className={style.period}>{job.period}</span>
                <h4 className={style.role}>{job.role}</h4>
                <span className={style.company}>{job.company}</span>
                <p className={style.description}>{job.description}</p>
                {/* "previous" só existe em alguns itens. && = só mostra se existir */}
                {job.previous && <p className={style.previous}>{job.previous}</p>}
              </li>
            ))}
          </ol>
        </div>

        {/* ---------- Coluna 2: formação ---------- */}
        <div>
          <h3 className={style.group_title}>{t("experience.education_title")}</h3>
          <ol className={style.timeline}>
            {education.map((course) => (
              <li key={course.course} className={style.item}>
                <span className={style.period}>{course.period}</span>
                <h4 className={style.role}>{course.course}</h4>
                <span className={style.company}>{course.school}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
