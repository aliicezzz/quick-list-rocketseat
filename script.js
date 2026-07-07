const input = document.querySelector('.item-input');
const addButton = document.querySelector('.item-button');
const list = document.querySelector('.item-list');
const message = document.querySelector('.input-message');
const deleteNotification = document.querySelector('.delete-notification');
let notificationTimeout = null;

const hideDeleteNotification = () => {
  deleteNotification.classList.remove('show');
  deleteNotification.innerHTML = '';
  if (notificationTimeout) {
    clearTimeout(notificationTimeout);
    notificationTimeout = null;
  }
};

const showDeleteNotification = () => {
  hideDeleteNotification();

  const notificationContent = document.createElement('div');
  notificationContent.className = 'notification-content';

  const alertIcon = document.createElement('img');
  alertIcon.src = './img/alert-circle-stroke-rounded.png';
  alertIcon.alt = 'Alerta';
  alertIcon.className = 'delete-notification-icon';

  const removedText = document.createElement('span');
  removedText.textContent = 'O item foi removido da lista';

  notificationContent.appendChild(alertIcon);
  notificationContent.appendChild(removedText);

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'delete-notification-close';
  closeButton.setAttribute('aria-label', 'Fechar notificação');

  const closeIcon = document.createElement('img');
  closeIcon.src = './img/x-stroke-rounded.png';
  closeIcon.alt = '';
  closeIcon.setAttribute('aria-hidden', 'true');
  closeIcon.className = 'delete-notification-icon';

  closeButton.appendChild(closeIcon);
  closeButton.addEventListener('click', hideDeleteNotification);

  deleteNotification.appendChild(notificationContent);
  deleteNotification.appendChild(closeButton);
  deleteNotification.classList.add('show');

  notificationTimeout = setTimeout(hideDeleteNotification, 5000);
};

const createItemRow = (value) => {
  const row = document.createElement('div');
  row.className = 'item-row';

  const label = document.createElement('label');
  label.className = 'item-row-label';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'item-checkbox';

  const text = document.createElement('span');
  text.className = 'item-text';
  text.textContent = value;

  checkbox.addEventListener('change', () => {
    row.classList.toggle('item-completed', checkbox.checked);
  });

  label.appendChild(checkbox);
  label.appendChild(text);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'item-delete';
  deleteButton.setAttribute('aria-label', 'Excluir item');

  const deleteIcon = document.createElement('img');
  deleteIcon.src = './img/delete-01-stroke-rounded.png';
  deleteIcon.alt = '';
  deleteIcon.setAttribute('aria-hidden', 'true');

  deleteButton.appendChild(deleteIcon);
  deleteButton.addEventListener('click', () => {
    row.remove();
    showDeleteNotification();
  });

  row.appendChild(label);
  row.appendChild(deleteButton);
  list.appendChild(row);
};

const addItem = () => {
  const value = input.value.trim();
  if (!value) {
    message.textContent = 'Por favor, digite um item antes de adicionar.';
    return;
  }

  if (value.length > 50) {
    message.textContent = 'Não é possível adicionar. O máximo é 50 caracteres.';
    return;
  }

  message.textContent = '';

  createItemRow(value);

  input.value = '';
  input.focus();
};

const initialItems = ['Pão de Forma', 'Café Preto', 'Suco de Laranja', 'Bolacha'];
initialItems.forEach(createItemRow);

addButton.addEventListener('click', addItem);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addItem();
  }
});
