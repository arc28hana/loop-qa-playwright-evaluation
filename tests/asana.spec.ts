import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { BoardPage } from '../pages/board.page';
import testDataJson from '../test-data/testData.json';

interface AsanaTestData {
  testCase: string;
  app: string;
  task: string;
  column: string;
  tags: string[];
}

const data = testDataJson as AsanaTestData[];

test.describe('Asana Data Driven Tests', () => {

  data.forEach((item) => {

    test(`${item.testCase} - Verify ${item.task}`, async ({ page }) => {

      const loginPage = new LoginPage(page);
      const boardPage = new BoardPage(page);

      // Step 1: Login
      await loginPage.goto();
      await loginPage.login('admin', 'password123');

      // Step 2: Navigate to application
      await boardPage.openApp(item.app);

      // Step 3: Verify task exists in correct column
      await boardPage.verifyTask(item.column, item.task);

      // Step 4: Verify tags
      await boardPage.verifyTags(item.column, item.task, item.tags);

    });

  });

});