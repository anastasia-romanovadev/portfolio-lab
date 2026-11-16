export type IconName =
  | "projects"
  | "experience"
  | "achievements"
  | "about"
  | "skills"
  | "contacts"
  | "games"
  | "settings"
  | "resume"
  | "arrow"
  | "close"
  | "menu";

const paths: Record<IconName, string> = {
  projects: "M3 7h7l2 3h9v10H3Z M3 7V4h7l2 3h9v3",
  experience: "M4 7h16v13H4Z M9 7V4h6v3 M4 12h16 M10 12v3h4v-3",
  achievements:
    "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z",
  about: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-3a8 8 0 0 1 16 0v3",
  skills: "m8 6-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18",
  contacts: "M3 5h18v14H3Z m0 0 9 8 9-8",
  games:
    "M7 7h10a4 4 0 0 1 4 3l1 7a2 2 0 0 1-3 2l-4-3H9l-4 3a2 2 0 0 1-3-2l1-7a4 4 0 0 1 4-3Z M7 10v5 M4.5 12.5h5 M16 11h.1 M19 14h.1",
  settings: "M4 6h16 M4 12h16 M4 18h16 M8 3v6 M16 9v6 M10 15v6",
  resume: "M5 2h9l5 5v15H5Z M14 2v6h5 M8 12h8 M8 16h8",
  arrow: "M5 12h14 m-6-6 6 6-6 6",
  close: "m6 6 12 12 M18 6 6 18",
  menu: "M4 8h16 M4 16h16",
};

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
