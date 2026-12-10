import { expect, test } from "@playwright/test";

test("browser history closes an open dialog and focuses the new page", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Посмотреть проекты" }).click();
  await expect(
    page.getByRole("heading", { name: "Проекты", exact: true }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page.getByRole("button", { name: "Обо мне", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Анастасия/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.goForward();
  await expect(
    page.getByRole("heading", { name: "Проекты", exact: true }),
  ).toBeFocused();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Проекты", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".site-header")).toHaveCount(1);
});

test("choosing the current page returns focus to the menu button", async ({
  page,
}) => {
  await page.goto("/#/projects");
  await page.getByRole("button", { name: "Открыть меню" }).click();
  const link = page
    .getByRole("navigation")
    .getByRole("link", { name: "Проекты", exact: true });
  await expect(link).toHaveAttribute("aria-current", "page");
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Открыть меню" }),
  ).toBeFocused();
  await expect(page.getByRole("navigation")).toBeHidden();
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page.getByRole("button", { name: "Обо мне", exact: true }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Открыть меню" }),
  ).toBeFocused();
});

test("all project entry points are links and support opening a new tab", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Посмотреть проекты" }),
  ).toHaveAttribute("href", "#/projects");
  await expect(
    page.getByRole("link", { name: "Projects — Проекты" }),
  ).toHaveAttribute("href", "#/projects");
  await page.getByRole("button", { name: "Открыть меню" }).click();
  const menuLink = page
    .getByRole("navigation")
    .getByRole("link", { name: "Проекты", exact: true });
  await expect(menuLink).toHaveAttribute("href", "#/projects");
  const newTab = context.waitForEvent("page");
  await menuLink.click({ modifiers: ["ControlOrMeta"] });
  const opened = await newTab;
  await expect(opened).toHaveURL(/#\/projects$/);
  await expect(
    opened.getByRole("heading", { name: "Проекты", exact: true }),
  ).toBeVisible();
  await expect(page).not.toHaveURL(/#\/projects$/);
  await opened.close();
  await menuLink.click();
  await page
    .getByRole("link", { name: "Анастасия Романова — главная" })
    .click();
  await expect(
    page.getByRole("link", { name: "Посмотреть проекты" }),
  ).toBeVisible();
});

test("categories keep their position and support keyboard and touch", async ({
  page,
  isMobile,
}) => {
  await page.goto("/#/projects");
  const switcher = page.getByRole("group", { name: "Категория проектов" });
  const before = await switcher.boundingBox();
  await page.getByRole("radio", { name: "Коммерческие", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("heading", { name: "Jewellery Box — шкатулка украшений" }),
  ).toBeVisible();
  expect(await switcher.boundingBox()).toEqual(before);
  await expect(
    page.getByRole("link", { name: "Открыть Jewellery Box" }),
  ).toHaveAttribute("href", "https://moms-jewellery-box.vercel.app/");
  await expect(
    page.getByRole("link", { name: "Посмотреть на GitHub" }),
  ).toHaveAttribute("href", "https://github.com/anastasia-romanovadev");
  const commercial = switcher.locator("label").first();
  if (isMobile) await commercial.tap();
  else await commercial.click();
  await expect(
    page.getByText("Коммерческие проекты, над которыми я работала в командах."),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("skip link preserves the route and moves focus to content", async ({
  page,
}) => {
  await page.goto("/#/projects");
  const skip = page.getByRole("link", { name: "К содержимому" });
  await skip.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#\/projects$/);
  await expect(page.getByRole("main")).toBeFocused();
});
