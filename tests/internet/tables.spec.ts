import { test, expect } from './fixtures';

test.describe('Таблиця даних', () => {
  test.beforeEach(async ({ tablePage }) => {
    // allTextContents() не чекає, тому спершу переконуємося, що таблиця відображена
    await expect(tablePage.rows).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ tablePage }) => {
    const conway = tablePage.row('Conway');
    await expect(conway.email).toHaveText('tconway@earthlink.net');
    await expect(conway.due).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ tablePage }) => {
    const sorted = [...(await tablePage.lastNameValues())].sort();
    await tablePage.sortByLastName();
    await expect(tablePage.lastNames).toHaveText(sorted);
  });

  test('сума значень стовпця відповідає очікуваній', async ({ tablePage }) => {
    const total = (await tablePage.dueValues()).reduce((sum, n) => sum + n, 0);
    expect(total).toBeCloseTo(251.0, 2);
  });
});
