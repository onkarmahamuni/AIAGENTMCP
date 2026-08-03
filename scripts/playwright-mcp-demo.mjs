import { chromium } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const demoPath = path.join(__dirname, '..', 'public', 'mcp-demo.html');
const screenshotPath = path.join(__dirname, '..', 'test-results', 'mcp-demo.png');

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

await page.goto(`file://${demoPath}`);
await page.fill('#name', 'Ada');
await page.click('#submit');
await page.waitForSelector('#result');
console.log('Result text:', await page.locator('#result').textContent());
await page.screenshot({ path: screenshotPath, fullPage: true });
console.log('Screenshot saved to:', screenshotPath);

await browser.close();
