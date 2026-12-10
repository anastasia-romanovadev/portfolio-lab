export type SectionId =
  | "projects"
  | "experience"
  | "achievements"
  | "about"
  | "skills"
  | "contacts"
  | "games"
  | "settings"
  | "resume";
export type ModalSectionId = Exclude<SectionId, "projects">;
type Section = {
  id: SectionId;
  label: string;
  title: string;
  folder?: boolean;
};

export const sections: readonly Section[] = [
  { id: "projects", label: "Projects", title: "Проекты", folder: true },
  { id: "experience", label: "Experience", title: "Опыт", folder: true },
  { id: "achievements", label: "Achievements", title: "Достижения" },
  { id: "about", label: "About me", title: "Обо мне" },
  { id: "skills", label: "Skills", title: "Навыки", folder: true },
  { id: "contacts", label: "Contacts", title: "Контакты" },
  { id: "games", label: "Games", title: "Игры" },
  { id: "settings", label: "Settings", title: "Оформление" },
  { id: "resume", label: "Resume", title: "Резюме" },
];
