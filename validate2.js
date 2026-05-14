const fs = require('fs');
const html = fs.readFileSync('C:/Users/Harry/Desktop/Projects/School Choice/school-game/index.html', 'utf8');

// Extract JavaScript
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  try {
    new Function(scriptMatch[1]);
    console.log('JavaScript syntax: VALID');
  } catch (e) {
    console.log('JavaScript syntax ERROR:', e.message);
  }
}

// Count tags
const openDivs = (html.match(/<div[^>]*>/g) || []).length;
const closeDivs = (html.match(/<\/div>/g) || []).length;
console.log('Open div tags:', openDivs);
console.log('Close div tags:', closeDivs);
console.log('Div balance:', openDivs === closeDivs ? 'OK' : 'MISMATCH');

// Check for unclosed script
const openScript = (html.match(/<script/g) || []).length;
const closeScript = (html.match(/<\/script>/g) || []).length;
console.log('Script tags:', openScript, 'open,', closeScript, 'close');

// Check basic HTML structure
const hasDoctype = html.startsWith('<!DOCTYPE');
const hasHtmlOpen = html.includes('<html');
const hasHtmlClose = html.includes('</html>');
const hasBodyOpen = html.includes('<body');
const hasBodyClose = html.includes('</body>');
console.log('Has DOCTYPE:', hasDoctype);
console.log('Has <html>:', hasHtmlOpen);
console.log('Has </html>:', hasHtmlClose);
console.log('Has <body>:', hasBodyOpen);
console.log('Has </body>:', hasBodyClose);

// Check for screen-number-game structure
const ngScreen = html.match(/id="screen-number-game"/);
if (ngScreen) {
  const idx = html.indexOf('id="screen-number-game"');
  const chunk = html.substring(idx, idx + 2000);
  console.log('\nNumber game screen HTML:');
  console.log(chunk.substring(0, 500) + '...');
}