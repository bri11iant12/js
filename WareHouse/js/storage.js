const key = 'warehouseItems';

export function getItem() {
  const items = localStorage.getItem(key);
  if (items) {
    return JSON.parse(items);
  }
  return [];
}


export function saveItem(item) {
    localStorage.setItem(key, JSON.stringify(item));
}

export function addItem(item) {
    const items = getItem();
    items.push(item);
    saveItem(items);
}

export function deleteItem(i) {
    const items = getItem();
    items.splice(i, 1);
    saveItem(items);
}