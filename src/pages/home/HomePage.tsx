import "./home.scss";
import "./workspace.scss";
import { Icon } from "../../shared/ui/Icon";
import { sections, type ModalSectionId } from "../../shared/config/sections";

export function HomePage({
  onOpenSection,
}: {
  onOpenSection: (id: ModalSectionId, trigger: HTMLElement) => void;
}) {
  return (
    <main id="main" className="main-layout" tabIndex={-1}>
      <section className="introduction" aria-labelledby="name">
        <p className="eyebrow">Frontend Developer</p>
        <h1 id="name" tabIndex={-1}>
          Анастасия
          <br />
          <span>Романова</span>
          <span className="name-dot">.</span>
        </h1>
        <ul className="achievements">
          <li>
            <span className="achievement-mark">↗</span>
            <p>
              Сократила время разработки типовых задач <strong>на 35%</strong> с
              AI-агентами
            </p>
          </li>
          <li>
            <span className="achievement-mark">↗</span>
            <p>
              Повысила Lighthouse Performance <strong>на 15–25 пунктов</strong>
            </p>
          </li>
          <li>
            <span className="achievement-mark">↗</span>
            <p>
              Автоматизировала обновление GraphQL-схемы:{" "}
              <strong>2 минуты вместо 15–20</strong>
            </p>
          </li>
        </ul>
        <div className="hero-actions">
          <a href="#/projects" className="button button-primary">
            Посмотреть проекты
            <Icon name="arrow" />
          </a>
          <button
            type="button"
            className="button button-secondary"
            onClick={(event) => onOpenSection("contacts", event.currentTarget)}
          >
            Связаться
          </button>
        </div>
      </section>

      <section className="workspace" aria-label="Разделы портфолио">
        <div className="desktop-icons">
          {sections.map(({ id, ...section }) => {
            const content = (
              <>
                <span
                  className={
                    section.folder
                      ? "desktop-art folder-art"
                      : `desktop-art symbol-art symbol-${id}`
                  }
                >
                  <Icon name={id} />
                </span>
                <span className="desktop-label" lang="en">
                  {section.label}
                </span>
              </>
            );
            return id === "projects" ? (
              <a
                className="desktop-item item-projects"
                key={id}
                href="#/projects"
                aria-label={`${section.label} — ${section.title}`}
              >
                {content}
              </a>
            ) : (
              <button
                className={`desktop-item item-${id}`}
                key={id}
                type="button"
                aria-label={`${section.label} — ${section.title}`}
                aria-haspopup="dialog"
                onClick={(event) => onOpenSection(id, event.currentTarget)}
              >
                {content}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
