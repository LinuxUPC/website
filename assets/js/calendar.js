function prepareWindowControls(dialog) {
  dialog.querySelectorAll('.window-controls > button').forEach((btn) => {
    btn.querySelector('svg')?.setAttribute('aria-hidden', 'true');
    if (btn.classList.contains('close-icon')) {
      btn.setAttribute('aria-label', 'Tanca');
    } else {
      btn.setAttribute('aria-hidden', 'true');
      btn.tabIndex = -1;
    }
  });
}

document.addEventListener('click', async (e) => {
  const dialog = document.querySelector('#calendarDialog');
  if (!dialog) return;

  // Open
  if (e.target.closest('#calendarButton')) {
    prepareWindowControls(dialog);
    dialog.showModal(); // manage the focus, close with Esc and return focus to the botón
    return;
  }

  if (!dialog.open) return;

  // Close with click to icon and outside of popup
  const r = dialog.getBoundingClientRect();
  const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (outside || e.target.closest('.close-icon')) {
    dialog.close();
    return;
  }

  // Copy URL
  const copy = e.target.closest('#calendarCopy');
  if (copy) {
    const url = document.querySelector('#calendarUrl');
    const status = document.querySelector('#calendarStatus');
    try {
      await navigator.clipboard.writeText(url.value);
    } catch {
      url.select();
      document.execCommand('copy');
    }
    copy.textContent = 'Copiat!';
    status.textContent = 'Enllaç copiat al porta-retalls';
    setTimeout(() => {
      copy.textContent = 'Copia';
      status.textContent = '';
    }, 2000);
  }
});

// Select url and not editable
document.addEventListener('focusin', (e) => {
  if (e.target.id === 'calendarUrl') e.target.select();
});
