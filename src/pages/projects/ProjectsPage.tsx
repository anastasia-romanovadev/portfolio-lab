import { useState } from "react";
import { PageLayout } from "../../shared/ui/PageLayout";
import { Icon } from "../../shared/ui/Icon";
import { Experience } from "../../features/profile/Experience";
import "../../features/profile/profile.scss";
import "./projects.scss";

function ProjectsContent() {
  const [category, setCategory] = useState<"commercial" | "personal">(
    "commercial",
  );
  return (
    <>
      <fieldset className="project-switch">
        <legend className="project-switch-label">Категория проектов</legend>
        <label>
          <input
            type="radio"
            name="project-category"
            checked={category === "commercial"}
            onChange={() => setCategory("commercial")}
          />
          <span>Коммерческие</span>
        </label>
        <label>
          <input
            type="radio"
            name="project-category"
            checked={category === "personal"}
            onChange={() => setCategory("personal")}
          />
          <span>Мои проекты</span>
        </label>
      </fieldset>
      {category === "commercial" ? (
        <Experience projects />
      ) : (
        <div>
          <article className="profile-section">
            <p className="profile-meta">Личный проект · PWA</p>
            <h3>Jewellery Box — шкатулка украшений</h3>
            <p>
              Приложение для учёта личной коллекции украшений: каталог с
              фотографиями, фильтрацией, настраиваемыми полями карточек и
              аналитикой веса и стоимости коллекции.
            </p>
            <p>
              Работает офлайн и хранит данные на устройстве в IndexedDB.
              Поддерживает резервное копирование и восстановление из ZIP,
              адаптивный интерфейс, светлую и тёмную темы.
            </p>
            <ul className="skill-list" aria-label="Технологии Jewellery Box">
              {[
                "React",
                "TypeScript",
                "Vite",
                "Mantine",
                "Dexie.js",
                "Vitest",
                "Playwright",
              ].map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <a
              className="project-link"
              href="https://moms-jewellery-box.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть Jewellery Box <Icon name="arrow" />
              <span className="project-switch-label"> (в новой вкладке)</span>
            </a>
          </article>
          <section className="profile-section">
            <h3>Тестовые задания</h3>
            <p>
              На моём GitHub также собраны тестовые задания с примерами решения
              frontend-задач.
            </p>
            <a
              className="project-link"
              href="https://github.com/anastasia-romanovadev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Посмотреть на GitHub <Icon name="arrow" />
              <span className="project-switch-label"> (в новой вкладке)</span>
            </a>
          </section>
        </div>
      )}
    </>
  );
}

export function ProjectsPage() {
  return (
    <PageLayout title="Проекты">
      <div className="profile-content">
        <ProjectsContent />
      </div>
    </PageLayout>
  );
}
