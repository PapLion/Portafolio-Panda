export const URBAN_PATH = '/images/ui/urban';

export const urbanCategories = [
  { id: 'terminal', label: { en: 'Terminal & HUD', es: 'Terminal y HUD' } },
  { id: 'commerce', label: { en: 'Commerce', es: 'Comercio' } },
  { id: 'storage', label: { en: 'Inventory', es: 'Inventario' } },
  { id: 'mobility', label: { en: 'Vehicles & upgrades', es: 'Vehículos y mejoras' } },
];

const board = (id, category, enTitle, esTitle, enNote, esNote) => ({
  id, category, title: { en: enTitle, es: esTitle }, note: { en: enNote, es: esNote },
});

export const urbanBoards = [
  board('terminal', 'terminal', 'District terminal', 'Terminal del distrito',
    'The wallet, day and player status stay visible across district services.',
    'La cartera, el día y el estado del jugador se mantienen visibles entre servicios.'),
  board('market', 'commerce', 'Corner market', 'Mercado de barrio',
    'Search, sort, filter and inspect products before choosing a quantity.',
    'Busca, ordena, filtra e inspecciona productos antes de elegir la cantidad.'),
  board('checkout', 'commerce', 'Purchase confirmation', 'Confirmación de compra',
    'The payment slip previews quantity, total and the resulting wallet balance.',
    'El comprobante anticipa la cantidad, el total y el saldo resultante.'),
  board('inventory', 'storage', 'Bag and locker', 'Bolso y casillero',
    'Inspect stacked items, use consumables and transfer goods between storage locations.',
    'Inspecciona artículos apilados, usa consumibles y mueve productos entre el bolso y el casillero.'),
  board('garage', 'mobility', 'City garage', 'Garaje urbano',
    'A vehicle instrument panel compares speed, range and cargo in the showroom.',
    'El tablero de instrumentos compara velocidad, autonomía y carga en la sala de exhibición.'),
  board('vending', 'commerce', 'Station vending', 'Máquina de la estación',
    'Numbered vending slots share the market’s checkout, wallet and inventory.',
    'Las ranuras numeradas comparten la confirmación de compra, la cartera y el inventario del mercado.'),
  board('upgrades', 'mobility', 'Service upgrades', 'Mejoras de servicios',
    'Review current and next values for locker capacity, vehicle range and cargo.',
    'Consulta los valores actuales y siguientes de capacidad, autonomía y carga.'),
  board('insufficient', 'commerce', 'Insufficient funds', 'Saldo insuficiente',
    'The confirmation explains the shortfall and disables the purchase.',
    'La confirmación muestra cuánto falta y desactiva la compra.'),
  board('mobile', 'terminal', 'Phone layout', 'Diseño para teléfono',
    'The terminal uses bottom navigation and a single scrolling column on phones.',
    'La terminal usa navegación inferior y una sola columna desplazable en teléfonos.'),
];

export const urbanCover = urbanBoards[0];

const urbanWidths = (item) => item.id === 'mobile' ? [320, 349] : [640, 1280];
const urbanPath = (item, width) => `${URBAN_PATH}/${item.id}-${width}.webp`;

export function urbanImage(item) {
  const widths = urbanWidths(item);
  return {
    src: urbanPath(item, widths[0]),
    srcset: widths.map((width) => `${urbanPath(item, width)} ${width}w`).join(', '),
  };
}

export const urbanFullImage = (item) => urbanPath(item, urbanWidths(item)[1]);
