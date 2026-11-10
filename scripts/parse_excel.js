const fs = require('fs');
const path = require('path');

// 1. Read sharedStrings.xml
const sharedStringsXml = fs.readFileSync(path.join(__dirname, '../temp_excel/xl/sharedStrings.xml'), 'utf8');
const sharedStrings = [];
const stringMatches = sharedStringsXml.matchAll(/<si>(.*?)<\/si>/gs);
for (const match of stringMatches) {
  const tMatches = match[1].matchAll(/<t[^>]*>(.*?)<\/t>/gs);
  let text = '';
  for (const tm of tMatches) {
    text += tm[1];
  }
  sharedStrings.push(text);
}
console.log(`Found ${sharedStrings.length} shared strings.`);
console.log('First 20 shared strings:', sharedStrings.slice(0, 20));

// 2. Read sheet1.xml
const sheetXml = fs.readFileSync(path.join(__dirname, '../temp_excel/xl/worksheets/sheet1.xml'), 'utf8');
const rows = [];
const rowMatches = sheetXml.matchAll(/<row[^>]*r="(\d+)"[^>]*>(.*?)<\/row>/gs);

for (const rMatch of rowMatches) {
  const rowNum = parseInt(rMatch[1]);
  const rowContent = rMatch[2];
  const cells = {};
  
  const cellMatches = rowContent.matchAll(/<c[^>]*r="([A-Z]+)\d+"([^>]*)>(.*?)<\/c>/gs);
  for (const cMatch of cellMatches) {
    const col = cMatch[1];
    const attributes = cMatch[2];
    const inner = cMatch[3];
    const isString = attributes.includes('t="s"');
    const valMatch = inner.match(/<v>(.*?)<\/v>/);
    let val = valMatch ? valMatch[1] : '';
    
    if (isString && val !== '') {
      val = sharedStrings[parseInt(val)] || '';
    }
    cells[col] = val;
  }
  rows.push({ row: rowNum, cells });
}

console.log(`Parsed ${rows.length} rows.`);
console.log('Row 1 (Headers):', rows[0]);
if (rows.length > 1) {
  console.log('Row 2 (Sample data):', rows[1]);
}
if (rows.length > 2) {
  console.log('Row 3 (Sample data):', rows[2]);
}

fs.writeFileSync(path.join(__dirname, '../parsed_inventory_raw.json'), JSON.stringify(rows, null, 2));
