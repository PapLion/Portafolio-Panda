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
  board('garage', 'mobility', 'City garage', 'Garaje urbano',
    'Three original vehicle illustrations anchor the showroom, with ownership, selection and performance readouts.',
    'Tres ilustraciones originales de vehículos dominan la sala, con selección, estado de propiedad e indicadores de rendimiento.'),
  board('hud', 'terminal', 'Street HUD', 'HUD de calle',
    'Independent widgets show the wallet, time, active ride, player status and the Union Station interaction.',
    'Indicadores independientes muestran la cartera, la hora, el vehículo activo, el estado y la interacción de Union Station.'),
  board('terminal', 'terminal', 'Transit directory', 'Directorio de transporte',
    'The Union Station interaction opens a compact directory of neighborhood services.',
    'La interacción de Union Station abre un directorio compacto de servicios del barrio.'),
  board('market', 'commerce', 'Corner market', 'Mercado de barrio',
    'Illustrated merchandise sits on Union Goods shelves. Hanging price tags and a counter ticket lead to checkout.',
    'Los productos ilustrados están en los estantes de Union Goods. Los precios y el comprobante de mostrador guían la compra.'),
  board('checkout', 'commerce', 'Purchase confirmation', 'Confirmación de compra',
    'The payment slip previews quantity, total and the resulting wallet balance.',
    'El comprobante anticipa la cantidad, el total y el saldo resultante.'),
  board('inventory', 'storage', 'Bag and locker', 'Bolso y casillero',
    'Inspect stacked items, use consumables and transfer goods between storage locations.',
    'Inspecciona artículos apilados, usa consumibles y mueve productos entre el bolso y el casillero.'),
  board('vending', 'commerce', 'Station vending', 'Máquina de la estación',
    'Choose a numbered compartment with the keypad and insert credit on the machine display.',
    'Elige un compartimento numerado con el teclado e inserta crédito en la pantalla de la máquina.'),
  board('dispensing', 'commerce', 'Vending retrieval tray', 'Bandeja de entrega',
    'The machine drops the selected item into its tray after a completed purchase.',
    'La máquina muestra el artículo seleccionado en la bandeja al completar la compra.'),
  board('upgrades', 'mobility', 'Workbench kits', 'Kits del taller',
    'Install a kit to increase locker capacity, vehicle range or cargo. The kit shows the current and next values.',
    'Instala un kit para ampliar la capacidad, la autonomía o la carga. El kit muestra el valor actual y el siguiente.'),
  board('insufficient', 'commerce', 'Insufficient funds', 'Saldo insuficiente',
    'The confirmation explains the shortfall and disables the purchase.',
    'La confirmación muestra cuánto falta y desactiva la compra.'),
  board('mobile', 'terminal', 'Phone layout', 'Diseño para teléfono',
    'The transit directory rearranges its destination signs for touch on a portrait screen.',
    'El directorio reorganiza las señales de destinos para el uso táctil en una pantalla vertical.'),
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
