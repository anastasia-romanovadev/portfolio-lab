import { useEffect, useRef, useState } from "react";
import { AppearanceSettings } from "../../features/appearance/AppearanceSettings";
import { useAppearance } from "../../features/appearance/useAppearance";
import { Icon } from "../../shared/ui/Icon";
import { Modal } from "../../shared/ui/Modal";
import { sections, type SectionId } from "./sections";
import { ProfileContent } from "./ProfileContent";
import "./home.scss";

export function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [returnFocus, setReturnFocus] = useState<HTMLElement | null>(null);
  const { appearance, updateAppearance, resetAppearance, storageError } =
    useAppearance();
  const selected = sections.find((section) => section.id === activeSection);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 960px)");
    const onResize = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onResize);
    return () => media.removeEventListener("change", onResize);
  }, []);

  function openSection(id: SectionId, trigger: HTMLElement, fromMenu = false) {
    setReturnFocus(fromMenu ? menuButton.current : trigger);
    setMenuOpen(false);
    setActiveSection(id);
  }

  return (
    <div className="portfolio">
      <a href="#main" className="skip-link">
        К содержимому
      </a>
      <header
        className="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <a
          className="wordmark"
          href="#main"
          aria-label="Анастасия Романова — главная"
        >
          ar<span>.</span>
        </a>
        <span className="header-caption">Личное пространство / портфолио</span>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>Меню</span>
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <div
          className="navigation-reveal"
          data-open={menuOpen}
          inert={!menuOpen}
          aria-hidden={!menuOpen}
        >
          <div className="navigation-clip">
            <nav
              id="site-navigation"
              className="site-navigation"
              aria-label="Разделы портфолио"
            >
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={(event) =>
                    openSection(section.id, event.currentTarget, true)
                  }
                >
                  <Icon name={section.id} />
                  <span>{section.title}</span>
                  <Icon name="arrow" />
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main id="main" className="main-layout" tabIndex={-1}>
        <section className="introduction" aria-labelledby="name">
          <p className="eyebrow">Frontend Developer</p>
          <h1 id="name">
            Анастасия
            <br />
            <span>Романова</span>
            <span className="name-dot">.</span>
          </h1>
          <ul className="achievements">
            <li>
              <span className="achievement-mark">↗</span>
              <p>
                Сократила время разработки типовых задач <strong>на 35%</strong>{" "}
                с AI-агентами
              </p>
            </li>
            <li>
              <span className="achievement-mark">↗</span>
              <p>
                Повысила Lighthouse Performance{" "}
                <strong>на 15–25 пунктов</strong>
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
            <button
              type="button"
              className="button button-primary"
              onClick={(event) => openSection("projects", event.currentTarget)}
            >
              Посмотреть проекты
              <Icon name="arrow" />
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={(event) => openSection("contacts", event.currentTarget)}
            >
              Связаться
            </button>
          </div>
        </section>

        <section className="workspace" aria-label="Разделы портфолио">
          <div className="desktop-icons">
            {sections.map((section) => (
              <button
                className={`desktop-item item-${section.id}`}
                key={section.id}
                type="button"
                aria-label={`${section.label} — ${section.title}`}
                aria-haspopup="dialog"
                onClick={(event) =>
                  openSection(section.id, event.currentTarget)
                }
              >
                <span
                  className={
                    section.folder
                      ? "desktop-art folder-art"
                      : `desktop-art symbol-art symbol-${section.id}`
                  }
                >
                  <Icon name={section.id} />
                </span>
                <span className="desktop-label" lang="en">
                  {section.label}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Анастасия Романова</span>
        <span>
          С вниманием к деталям{" "}
          <span className="footer-star" aria-hidden="true">
            ✳
          </span>
        </span>
      </footer>

      {selected && (
        <Modal
          title={selected.title}
          onClose={() => setActiveSection(null)}
          returnFocus={returnFocus}
        >
          {selected.id === "settings" ? (
            <AppearanceSettings
              appearance={appearance}
              onChange={updateAppearance}
              onReset={resetAppearance}
              storageError={storageError}
            />
          ) : selected.id === "contacts" ? (
            <div className="contacts">
              <p>Обсудим проект или познакомимся?</p>
              <a href="https://t.me/anastasia_romanovadev">
                <span>Telegram</span>
                <strong>@anastasia_romanovadev</strong>
                <Icon name="arrow" />
              </a>
              <a href="mailto:anastasia.romanova.dev@yandex.com">
                <span>Email</span>
                <strong>anastasia.romanova.dev@yandex.com</strong>
                <Icon name="arrow" />
              </a>
              <a href="tel:+79936418607">
                <span>Телефон</span>
                <strong>+7 (993) 641-86-07</strong>
                <Icon name="arrow" />
              </a>
            </div>
          ) : (
            <ProfileContent section={selected.id} />
          )}
        </Modal>
      )}
    </div>
  );
}
