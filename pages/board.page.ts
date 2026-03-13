import { expect, Page } from '@playwright/test';

export class BoardPage {
  constructor(private page: Page) {}

  async openApp(appName: string) {
    await this.page.getByRole('button', { name: appName }).click();
  }

  async verifyTask(columnName: string, taskName: string) {
    const column = this.page.locator('h2', { hasText: columnName }).locator('..');

    await expect(
      column.getByText(taskName, { exact: true })
    ).toBeVisible();
  }

  async verifyTags(columnName: string, taskName: string, tags: string[]) {
    const column = this.page.locator('h2', { hasText: columnName }).locator('..');

    const taskCard = column
      .getByText(taskName, { exact: true })
      .locator('..');

    for (const tag of tags) {
      await expect(
        taskCard.locator('span', { hasText: tag })
      ).toBeVisible();
    }
  }
}