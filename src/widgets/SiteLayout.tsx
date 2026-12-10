import { useEffect, useRef, useState, type ReactNode } from "react";
import { AppearanceSettings } from "../features/appearance/AppearanceSettings";
import type { useAppearance } from "../features/appearance/useAppearance";
import { Icon } from "../shared/ui/Icon";
import { Modal } from "../shared/ui/Modal";
import { sections, type ModalSectionId } from "../shared/config/sections";
import { ProfileContent } from "../features/profile/ProfileContent";
import "./site-layout.scss";

export function SiteLayout({
  appearanceSettings,
  children,
}: {
  appearanceSettings: ReturnType<typeof useAppearance>;
  children: (
    onOpenSection: (id: ModalSectionId, trigger: HTMLElement) => void,
  ) => ReactNode;
}) {
  const [activeSection, setActiveSection] = useState<ModalSectionId | null>(
    null,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [returnFocus, setReturnFocus] = useState<HTMLElement | null>(null);
  const { appearance, updateAppearance, resetAppearance, storageError } =
    appearanceSettings;
  const selected = sections.find((section) => section.id === activeSection);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 960px)");
    const onResize = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onResize);
    return () => media.removeEventListener("change", onResize);
  }, []);

  function openSection(id: ModalSectionId, trigger: HTMLElement) {
    setReturnFocus(trigger);
    setMenuOpen(false);
    setActiveSection(id);
  }

  return (
    <div className="portfolio">
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView();
        }}
      >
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
          href="#/"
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
              {sections.map(({ id, ...section }) =>
                id === "projects" ? (
                  <a
                    key={id}
                    href="#/projects"
                    aria-current={
                      window.location.hash === "#/projects" ? "page" : undefined
                    }
                    onClick={(event) => {
                      if (
                        event.ctrlKey ||
                        event.metaKey ||
                        event.shiftKey ||
                        event.altKey ||
                        event.button !== 0
                      )
                        return;
                      setMenuOpen(false);
                      if (window.location.hash === "#/projects")
                        menuButton.current?.focus();
                    }}
                  >
                    <Icon name={id} />
                    <span>{section.title}</span>
                    <Icon name="arrow" />
                  </a>
                ) : (
                  <button
                    key={id}
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(event) =>
                      openSection(id, menuButton.current ?? event.currentTarget)
                    }
                  >
                    <Icon name={id} />
                    <span>{section.title}</span>
                    <Icon name="arrow" />
                  </button>
                ),
              )}
            </nav>
          </div>
        </div>
      </header>

      {children(openSection)}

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
