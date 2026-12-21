const btn = document.getElementById('counterBtn');
let count = 0;

if (btn) {
  btn.addEventListener('click', () => {
    count += 1;
    btn.textContent = `Clicks: ${count}`;
  });
}
