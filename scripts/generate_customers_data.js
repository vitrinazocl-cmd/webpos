const fs = require('fs');

// Real Chilean first names & last names
const firstNames = [
  'Matías', 'Camila', 'Rodrigo', 'Daniela', 'Felipe', 'Constanza', 'Ignacio', 'Valentina',
  'Sebastián', 'Francisca', 'Tomás', 'Javiera', 'Benjamín', 'Catalina', 'Nicolás', 'Sofía',
  'Cristóbal', 'Isidora', 'Vicente', 'Antonia', 'Diego', 'Florencia', 'Joaquín', 'Martina',
  'Lucas', 'Emilia', 'Martín', 'Agustina', 'Maximiliano', 'Josefa', 'Gabriel', 'Maite',
  'Andrés', 'Fernanda', 'Gonzalo', 'Paula', 'Claudio', 'Macarena', 'Esteban', 'Carolina',
  'Eduardo', 'Monserrat', 'Patricio', 'Romina', 'Álvaro', 'Belén', 'Mauricio', 'Carla',
  'Alejandro', 'Paulina'
];

const lastNames = [
  'González', 'Muñoz', 'Rojas', 'Díaz', 'Pérez', 'Soto', 'Contreras', 'Silva',
  'Martínez', 'Morales', 'López', 'Fuentes', 'Valenzuela', 'Araya', 'Sepúlveda', 'Reyes',
  'Tapia', 'Torres', 'Pavez', 'Castro', 'Figueroa', 'Vargas', 'Guzmán', 'Navarro',
  'Bravo', 'Carrasco', 'Gómez', 'Herrera', 'Medina', 'Cortés', 'Cárdenas', 'Garrido',
  'Campos', 'Vega', 'Pizarro', 'Salas', 'Maldonado', 'Bustos', 'Mena', 'Vásquez'
];

const communes = [
  'Providencia', 'Las Condes', 'Ñuñoa', 'Santiago Centro', 'Maipú', 'La Florida',
  'Viña del Mar', 'Concepción', 'San Miguel', 'Macul', 'La Reina', 'Vitacura',
  'Puente Alto', 'Valparaíso', 'Temuco', 'Antofagasta', 'Rancagua', 'La Serena'
];

const categories = [
  { name: 'Cervezas & Licores', brand: 'CCU / Mistral', weight: 35 },
  { name: 'Gaseosas & Refrescos', brand: 'Coca-Cola Andina', weight: 30 },
  { name: 'Bebidas Energéticas', brand: 'Score Energy', weight: 15 },
  { name: 'Abarrotes & Despensa', brand: 'Iansa / Lucchetti', weight: 12 },
  { name: 'Snacks & Golosinas', brand: 'Evercrisp / Nestlé', weight: 8 }
];

// Valid Chilean RUT calculator (modulo 11)
function generateChileanRut(num) {
  let digits = num.toString();
  let sum = 0;
  let mul = 2;
  for (let i = digits.length - 1; i >= 0; i--) {
    sum += parseInt(digits[i]) * mul;
    mul = (mul === 7) ? 2 : mul + 1;
  }
  const rem = 11 - (sum % 11);
  let dv = '0';
  if (rem === 11) dv = '0';
  else if (rem === 10) dv = 'K';
  else dv = rem.toString();

  // Format with dots and hyphen: e.g. 15.849.201-K
  const formattedNum = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formattedNum}-${dv}`;
}

// Read products for realistic favorites
const products = JSON.parse(fs.readFileSync('real_inventory_bundle.json', 'utf8'));

const customers = [];

let baseRutNumber = 12450800;

for (let i = 1; i <= 150; i++) {
  const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lName1 = lastNames[Math.floor(Math.random() * lastNames.length)];
  const lName2 = lastNames[Math.floor(Math.random() * lastNames.length)];
  const fullName = `${fName} ${lName1} ${lName2}`;
  
  baseRutNumber += Math.floor(35000 + Math.random() * 45000);
  const rut = generateChileanRut(baseRutNumber);
  const commune = communes[Math.floor(Math.random() * communes.length)];

  // Clean email
  const cleanF = fName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const cleanL = lName1.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const emailDomain = ['gmail.com', 'outlook.cl', 'miempresa.cl', 'yahoo.com', 'icloud.com'][Math.floor(Math.random() * 5)];
  const email = `${cleanF}.${cleanL}${i}@${emailDomain}`;

  const phone = `+56 9 ${Math.floor(5000 + Math.random() * 4999)} ${Math.floor(1000 + Math.random() * 8999)}`;

  // Determine segment
  let segment = 'Ocasional';
  let totalSpent = 0;
  let purchasesCount = 0;
  let lastDaysAgo = 0;

  if (i <= 25) {
    // 25 VIPs
    segment = 'VIP';
    purchasesCount = Math.floor(35 + Math.random() * 55);
    totalSpent = Math.floor(950000 + Math.random() * 2200000);
    lastDaysAgo = Math.floor(1 + Math.random() * 7);
  } else if (i <= 80) {
    // 55 Frecuentes
    segment = 'Frecuente';
    purchasesCount = Math.floor(14 + Math.random() * 20);
    totalSpent = Math.floor(320000 + Math.random() * 550000);
    lastDaysAgo = Math.floor(2 + Math.random() * 15);
  } else if (i <= 125) {
    // 45 Ocasionales
    segment = 'Ocasional';
    purchasesCount = Math.floor(3 + Math.random() * 10);
    totalSpent = Math.floor(45000 + Math.random() * 240000);
    lastDaysAgo = Math.floor(5 + Math.random() * 30);
  } else {
    // 25 En Riesgo (Chrn Risk)
    segment = 'En Riesgo';
    purchasesCount = Math.floor(18 + Math.random() * 30); // Solían comprar bastante
    totalSpent = Math.floor(400000 + Math.random() * 750000);
    lastDaysAgo = Math.floor(45 + Math.random() * 45); // Hace 45 a 90 días no vienen
  }

  const avgTicket = Math.round(totalSpent / Math.max(1, purchasesCount));
  const loyaltyPoints = Math.round(totalSpent / 100);

  // Preference category
  const randCat = categories[Math.floor(Math.random() * categories.length)];

  // Pick 3 realistic frequent products from real inventory
  let candidateProducts = products.filter(p => {
    if (randCat.name.includes('Licores')) return p.sellingPrice > 8000 || p.name.includes('CORONA') || p.name.includes('CRISTAL');
    if (randCat.name.includes('Gaseosas')) return p.name.includes('COCA') || p.name.includes('CACHANTUN') || p.name.includes('BILZ');
    if (randCat.name.includes('Energéticas')) return p.name.includes('SCORE') || p.name.includes('MONSTER');
    return true;
  });
  if (candidateProducts.length < 3) candidateProducts = products;

  const sampleFavs = [];
  for (let k = 0; k < 3; k++) {
    const pick = candidateProducts[Math.floor(Math.random() * candidateProducts.length)];
    if (pick && !sampleFavs.find(x => x.sku === pick.sku)) {
      sampleFavs.push({
        sku: pick.sku,
        name: pick.name,
        price: pick.sellingPrice,
        brand: pick.brand
      });
    }
  }

  // Consumer Archetype
  let archetype = 'Consumidor Familiar & Hogar';
  if (randCat.name.includes('Licores')) {
    archetype = 'Consumidor Social & Nocturno (After-Office / Finde)';
  } else if (randCat.name.includes('Energéticas')) {
    archetype = 'Consumidor Impulso / Conveniencia (On-The-Go)';
  } else if (segment === 'VIP' && avgTicket > 25000) {
    archetype = 'Comprador Premium & Alto Ticket';
  }

  customers.push({
    id: `CLI-${String(i).padStart(3, '0')}`,
    name: fullName,
    rut: rut,
    phone: phone,
    email: email,
    commune: commune,
    segment: segment,
    favoriteCategory: randCat.name,
    favoriteBrand: randCat.brand,
    archetype: archetype,
    purchasesCount: purchasesCount,
    totalSpent: totalSpent,
    avgTicket: avgTicket,
    loyaltyPoints: loyaltyPoints,
    lastDaysAgo: lastDaysAgo,
    favoriteProducts: sampleFavs
  });
}

fs.writeFileSync('customers_150_dataset.json', JSON.stringify(customers, null, 2), 'utf8');
console.log(`Generated ${customers.length} realistic Chilean customers successfully!`);
