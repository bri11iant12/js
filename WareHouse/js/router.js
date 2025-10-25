import { showPreLoader, hidePreLoader } from './components.js';

export async function navigate(page) {
  showPreLoader();

  let module;
  if (page === 'warehouse') {
    module = await import('./pages/warehouse.js');
  } else if (page === 'addItem') {
    module = await import('./pages/addItem.js');
  }

  const app = document.querySelector('#app');
  app.innerHTML = '';
  if (page === 'warehouse') {
    module.renderWareHouse();
  } else if (page === 'addItem') {
    module.renderAddItemPage();
  }

  hidePreLoader();
}