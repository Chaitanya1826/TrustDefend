const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('BROWSER ERROR:', msg.text());
      const location = msg.location();
      console.log('LOCATION:', location.url, location.lineNumber, location.columnNumber);
      // Wait, let's also dump the args if we can
      Promise.all(msg.args().map(a => a.jsonValue())).then(args => {
        console.log('ARGS:', args);
      }).catch(() => {});
    }
  });

  page.on('pageerror', error => {
    console.log('PAGE ERROR:', error.message);
    console.log('STACK:', error.stack);
  });

  try {
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  } catch (e) {
    console.log('GOTO ERROR:', e.message);
  }

  setTimeout(() => {
    browser.close();
  }, 2000);
})();
