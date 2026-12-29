export function panelManager(root: HTMLElement) {
  const modal = document.createElement('dialog');
  modal.className = 'farm-dialog';
  modal.setAttribute('aria-labelledby', 'panel-title');
  const title = document.createElement('h2');
  title.id = 'panel-title';
  const body = document.createElement('div');
  body.className = 'panel-body';
  const close = document.createElement('button');
  close.textContent = 'Close';
  close.onclick = () => modal.close();
  modal.append(title, body, close);
  root.append(modal);
  modal.onkeydown = (e) => {
    if (e.repeat && e.target instanceof HTMLButtonElement && ['Enter', ' '].includes(e.key)) e.preventDefault();
    e.stopPropagation();
  };
  function open(name: string, content: HTMLElement[]) {
    title.textContent = name;
    body.replaceChildren(...content);
    body.scrollTop = 0;
    if (!modal.open) modal.showModal();
    close.focus();
  }
  return {
    open,
    modal,
    body,
    dispose() {
      modal.close();
      modal.remove();
    },
  };
}
