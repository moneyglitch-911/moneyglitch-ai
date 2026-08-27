const buttons = document.querySelectorAll('.bottom-nav button');
const toast = document.querySelector('.toast');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    toast.textContent = `${button.dataset.tab} selected`;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 1400);
  });
});

document.querySelector('.icon-button:first-child').addEventListener('click', () => {
  toast.textContent = 'Command menu ready';
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 1400);
});
