import { addItem } from '../storage.js';
import { navigate } from '../router.js';

export function renderAddItemPage () {
    const containerEl = document.querySelector('.app');

    const titleEl = document.createElement('h1');
    titleEl.textContent = 'Добавить запись';
    containerEl.appendChild(titleEl);

    const formEl = document.createElement('form');      // Создал форму для принятия объеетов и добавления на склад в таблицу
    formEl.innerHTML = `
    <input class='name' name='name' placeholder='Название товара' required>
    <input class='shelf' name='shelf' placeholder='Полка' required>
    <input class='weight' name='weight' type='number' placeholder='Вес' required>
    <input class='date' name='date' type='date' id='storageDate' placeholder='Время хранения' required>
    <button class='btn-add' type='submit'>Добавить</button>
    `;

    formEl.addEventListener('submit', function (e) {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(formEl).entries());

        if (!data.name.trim() || !data.shelf.trim()) {
            alert('Заполните все поля');
            return
        }

        if (Number(data.weight) <= 0) {
            alert('Вес должен быть больше 0');
            return;
        }

        addItem(data);
        navigate('warehouse');  // После добавления переход на страницу склада
    });

    containerEl.appendChild(formEl);
    return containerEl;
}