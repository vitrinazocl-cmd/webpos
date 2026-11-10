const fs = require('fs');
const data = JSON.parse(fs.readFileSync('parsed_inventory_raw.json', 'utf8'));

const headers = data[0].cells;
console.log('Headers:', headers);

const items = [];
const groups = new Set();
const taxes = new Set();

for (let i = 1; i < data.length; i++) {
  const c = data[i].cells;
  if (!c.A && !c.B) continue;
  
  const code = (c.A || '').trim();
  const description = (c.B || '').trim();
  const group = (c.C || 'GENERAL').trim();
  const tax = (c.D || '').trim();
  const price = parseFloat(c.E || '0');
  const stock = parseFloat(c.F || '0');
  
  if (group) groups.add(group);
  if (tax) taxes.add(tax);
  
  items.push({ code, description, group, tax, price, stock });
}

console.log(`Total active products: ${items.length}`);
console.log('Unique Groups (Marcas/Proveedores):', Array.from(groups));
console.log('Unique Taxes (Impuestos ILA/IVA):', Array.from(taxes));
console.log('First 5 items:', items.slice(0, 5));
console.log('Random 5 items:', items.slice(50, 55));
