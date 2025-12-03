const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  
  const errors = [];
  const warnings = [];
  
  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    if (type === 'error') {
      errors.push(text);
    } else if (type === 'warning') {
      warnings.push(text);
    }
  });
  
  page.on('pageerror', error => {
    errors.push(`Page error: ${error.message}`);
  });
  
  page.on('requestfailed', request => {
    if (request.failure().errorText !== 'net::ERR_ABORTED') {
      errors.push(`Request failed: ${request.url()} - ${request.failure().errorText}`);
    }
  });
  
  try {
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 10000 });
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const jsErrors = await page.evaluate(() => {
      const errors = [];
      const originalError = console.error;
      console.error = (...args) => {
        errors.push(args.join(' '));
        originalError.apply(console, args);
      };
      return errors;
    });
    
    console.log('\n=== Browser Console Check ===\n');
    
    const allErrors = [...errors, ...jsErrors];
    
    if (allErrors.length > 0) {
      console.log('❌ ERRORS FOUND:');
      allErrors.forEach((err, i) => console.log(`${i + 1}. ${err}`));
    } else {
      console.log('✅ No errors found');
    }
    
    if (warnings.length > 0) {
      console.log('\n⚠️  WARNINGS:');
      warnings.forEach((warn, i) => console.log(`${i + 1}. ${warn}`));
    }
    
    const title = await page.title();
    console.log(`\nPage title: ${title}`);
    
    const hasTimer = await page.evaluate(() => {
      return document.querySelector('.timer-display') !== null;
    });
    console.log(`Timer component loaded: ${hasTimer ? '✅' : '❌'}`);
    
  } catch (error) {
    console.error('Failed to check console:', error.message);
  } finally {
    await browser.close();
  }
})();

