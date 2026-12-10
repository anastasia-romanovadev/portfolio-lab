import { Experience } from "./Experience";
import type { SectionId } from "../../shared/config/sections";
import { Icon } from "../../shared/ui/Icon";
import { professionalAchievements, skillGroups } from "./profile";
import "./profile.scss";

function About() {
  return (
    <div className="profile-about">
      <p className="profile-lead">
        Frontend-разработчица с 5+ годами коммерческого опыта.
      </p>
      <p>
        Работала в командах от 8 до 16 человек над B2B-продуктами и внутренней
        автоматизацией крупных компаний. Участвовала в создании платформ с нуля:
        от пользовательских сценариев до MVP, архитектуры и переиспользуемых
        компонентов.
      </p>
      <p>
        Разрабатывала автоматизацию документооборота, формы, экспорт данных и
        интерфейсы для работы с аналитикой.
      </p>
      <h3>В команде</h3>
      <ul>
        <li>Участвовала в оценке и декомпозиции задач.</li>
        <li>Проводила онбординг и помогала junior-разработчику.</li>
        <li>Участвовала в код-ревью и внедряла UI-библиотеку.</li>
        <li>Презентовала фичи на демо заказчикам.</li>
      </ul>
    </div>
  );
}

function Skills() {
  return (
    <>
      {skillGroups.map((group) => (
        <section className="profile-section" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="skill-list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <section className="profile-section">
        <h3>Языки</h3>
        <p>Русский — родной. Английский — C1, продвинутый.</p>
      </section>
    </>
  );
}

function Education() {
  return (
    <section className="profile-section">
      <h3>Образование</h3>
      <p>Уральский технический институт связи и информатики (УрТИСИ), 2023.</p>
      <p>
        Высшее образование. Специальность: программирование в информационных
        системах.
      </p>
    </section>
  );
}

export function ProfileContent({ section }: { section: SectionId }) {
  if (section === "games") {
    return (
      <div className="placeholder">
        <Icon name="games" />
        <h3>Игры появятся позднее</h3>
        <p>
          Этот раздел пока в разработке. Уже можно познакомиться с моим опытом,
          навыками и проектами.
        </p>
      </div>
    );
  }

  return (
    <div className="profile-content">
      {section === "about" && <About />}
      {section === "skills" && <Skills />}
      {section === "experience" && <Experience />}
      {section === "achievements" &&
        professionalAchievements.map((item) => (
          <article className="profile-section" key={item.title}>
            <p className="profile-meta">{item.company}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      {section === "resume" && (
        <>
          <p className="profile-lead">
            Анастасия Романова · Frontend Developer
          </p>
          <About />
          <h3 className="profile-heading">Опыт работы</h3>
          <Experience />
          <h3 className="profile-heading">Профессиональные навыки</h3>
          <Skills />
          <Education />
        </>
      )}
    </div>
  );
}
