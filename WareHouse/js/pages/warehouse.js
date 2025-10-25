import { getItem } from '../storage.js';
import { navigate } from '../router.js';

export function renderWareHouse() {
  const containerEl = document.querySelector('.app');
  containerEl.innerHTML = '';

  const headerWrapper = document.createElement('div');
  headerWrapper.className = 'header-wrapper';

  const titleEl = document.createElement('h1');
  titleEl.textContent = 'Склад';

  const addBtn = document.createElement('button');
  addBtn.textContent = 'Добавить запись';
  addBtn.className = 'btn';
  addBtn.addEventListener('click', () => navigate('addItem'));

  headerWrapper.appendChild(titleEl);
  headerWrapper.appendChild(addBtn);
  containerEl.appendChild(headerWrapper);

  const table = document.createElement('table');

  const thead = document.createElement('thead');
  thead.innerHTML = `
    <tr>
        <th data-sort='name'>Название</th>
        <th data-sort='shelf'>Полка</th>
        <th data-sort='weight'>Вес</th>
        <th data-sort='date'>Время хранения</th>
        <th>Действия</th>
    </tr>
  `;
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  containerEl.appendChild(table);
  table.appendChild(tbody);

  function renderRows(items) {
    tbody.innerHTML = '';
    items.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.shelf}</td>
        <td>${item.weight}</td>
        <td>${item.date}</td>
        <td><button class='btn-del' data-name='${item.name}'>Удалить</button></td>
      `;
      tbody.appendChild(row);
    });
  }

  let items = getItem();
  renderRows(items);

  // track sort directions per column
  let sortDirection = { name: true, shelf: true, weight: true, date: true };

  function sortTable(column) {
    const direction = sortDirection[column] ? 1 : -1;

    items.sort((a, b) => {
      if (column === 'weight') {
        return direction * (Number(a.weight) - Number(b.weight));
      }
      if (column === 'date') {
        return direction * (new Date(a.date) - new Date(b.date));
      }
      // for string columns (name, shelf, etc.) use localeCompare
      return direction * String(a[column]).localeCompare(String(b[column]), 'ru');
    });

    sortDirection[column] = !sortDirection[column];
    renderRows(items);
  }

thead.addEventListener('click', (e) => {
  const th = e.target.closest('th[data-sort]');
  if (!th) return;

  const column = th.dataset.sort;
  sortTable(column);
});

  tbody.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-del');
    if (!btn) return;

    const name = btn.dataset.name;
    items = items.filter(item => item.name !== name);

    localStorage.setItem('warehouseItems', JSON.stringify(items));
    renderRows(items);
  });

  return containerEl;
}
