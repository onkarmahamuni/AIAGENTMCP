import { chromium } from '@playwright/test';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

await page.goto('https://example.com');
console.log('Title:', await page.title());
console.log('Heading:', await page.locator('h1').textContent());

await browser.close();
