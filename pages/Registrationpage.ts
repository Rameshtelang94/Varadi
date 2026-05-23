/* // Locators for Registration page
await page.getByText('View Registrations').click();
  await page.getByRole('button', { name: 'plus Create New Form' }).click();
  await page.getByRole('textbox', { name: '* Registration Form Name' }).click();
  await page.getByRole('textbox', { name: '* Registration Form Name' }).fill('CSK');
  await page.getByRole('textbox', { name: '* Date' }).click();
  await page.getByText('14', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Select time' }).click();
  await page.getByRole('button', { name: 'Now' }).click();
  await page.getByRole('combobox', { name: '* Give access to the Sthara' }).click();
  await page.getByText('Valay', { exact: true }).click();
  await page.locator('.ant-select-selection-overflow').click();
  await page.getByText('Vishweshwaraiah Valay').click();
  await page.getByRole('button', { name: 'plus Add Question' }).click();
  await page.getByRole('textbox', { name: 'Enter your question' }).click();
  await page.getByRole('textbox', { name: 'Enter your question' }).fill('please enter your name');
  await page.getByRole('button', { name: 'plus Add Question' }).click();
  await page.getByRole('textbox', { name: 'Enter your question' }).nth(1).click();
  await page.getByRole('textbox', { name: 'Enter your question' }).nth(1).fill('age');
  await page.getByRole('button', { name: 'save Create Form' }).click();
  await page.getByRole('heading', { name: 'CSK' }).click();

  */