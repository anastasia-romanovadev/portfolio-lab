import { expect, test, type Page } from "@playwright/test";

async function openSettings(page: Page) {
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page.getByRole("button", { name: "Оформление", exact: true }).click();
}

test("appearance persists across reload and page transitions", async ({
  page,
}) => {
  await page.goto("/");
  await openSettings(page);
  await page.getByText("Тёмная", { exact: true }).click();
  await page.getByText("Графит", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-accent", "graphite");
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Посмотреть проекты" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-accent", "graphite");
  await openSettings(page);
  await expect(
    page.getByRole("radio", { name: "Тёмная", exact: true }),
  ).toBeChecked();
  await page.getByRole("button", { name: "Сбросить настройки" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
  await expect(page.locator("html")).toHaveAttribute("data-accent", "teal");
});

for (const value of [
  "{broken",
  '["dark"]',
  '{"theme":"invalid","accent":42,"detail":null}',
]) {
  test(`invalid storage falls back safely: ${value}`, async ({ page }) => {
    await page.addInitScript(
      (stored) => localStorage.setItem("portfolio-appearance", stored),
      value,
    );
    await page.goto("/#/projects");
    await expect(
      page.getByRole("heading", { name: "Проекты", exact: true }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
    await expect(page.locator("html")).toHaveAttribute("data-accent", "teal");
    await expect(page.locator("html")).toHaveAttribute("data-detail", "ochre");
  });
}

test("storage failure is visible while selected appearance still applies", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage blocked", "SecurityError");
    };
  });
  await page.goto("/");
  await openSettings(page);
  await page.getByText("Тёмная", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("status")).toContainText(
    "Браузер не разрешил сохранить настройки",
  );
});
