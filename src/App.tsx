import { SiteLayout } from "./widgets/SiteLayout";
import { useEffect, useSyncExternalStore } from "react";
import { HomePage } from "./pages/home/HomePage";
import { ProjectsPage } from "./pages/projects/ProjectsPage";
import { useAppearance } from "./features/appearance/useAppearance";

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function App() {
  const route = useSyncExternalStore(
    subscribeToRoute,
    () => window.location.hash,
  );
  const appearanceSettings = useAppearance();
  const isProjects = route === "#/projects";

  useEffect(() => {
    // Wait for the old dialog to release focus before focusing the new page.
    const frame = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document
        .querySelector<HTMLElement>("main h1")
        ?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);

  return (
    <SiteLayout key={route} appearanceSettings={appearanceSettings}>
      {(onOpenSection) =>
        isProjects ? (
          <ProjectsPage />
        ) : (
          <HomePage onOpenSection={onOpenSection} />
        )
      }
    </SiteLayout>
  );
}

export default App;
