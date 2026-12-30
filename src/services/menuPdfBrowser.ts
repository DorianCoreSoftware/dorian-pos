// Keep a real link alive so a second, user-initiated tap works even after a long render.
export function presentMenuPdf(blob: Blob, fileName: string, preview: boolean, primary: string) {
  const url = URL.createObjectURL(blob);
  const save = document.createElement('a');
  save.href = url;
  save.download = fileName;
  save.textContent = 'Guardar PDF';
  const mobile = window.matchMedia('(pointer: coarse), (max-width: 820px)').matches;
  if (!preview && !mobile) {
    document.body.appendChild(save);
    save.click();
    save.remove();
    setTimeout(() => URL.revokeObjectURL(url), 120000);
    return;
  }

  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', 'Menú PDF');
  dialog.style.cssText = 'position:fixed;inset:0;margin:auto;width:min(86vw,360px);box-sizing:border-box;padding:22px;border:1px solid #444;border-radius:22px;background:#191919;color:white;font:16px system-ui;z-index:2147483647;box-shadow:0 0 0 100vmax #000a;max-height:90vh;overflow:auto';
  const title = document.createElement('strong');
  title.textContent = 'Tu menú está listo';
  title.style.fontSize = '22px';
  const note = document.createElement('p');
  note.style.cssText = 'font-size:14px;line-height:1.5;color:#ddd;margin:12px 0 18px';
  note.textContent = 'Si se abre el visor, usa Compartir y elige Guardar en Archivos o Descargar.';
  note.setAttribute('role', 'status');
  dialog.append(title, note);
  const add = (node: HTMLAnchorElement | HTMLButtonElement, label: string) => {
    node.textContent = label;
    node.style.cssText = 'display:block;box-sizing:border-box;width:100%;margin-top:8px;padding:14px;border:0;border-radius:14px;text-decoration:none;text-align:center;background:#313131;color:white;font:600 16px system-ui;cursor:pointer';
    dialog.appendChild(node);
  };
  add(save, 'Guardar PDF');
  save.style.borderBottom = '4px solid ' + primary;
  const open = document.createElement('a');
  open.href = url;
  open.target = '_blank';
  open.rel = 'noopener noreferrer';
  add(open, 'Abrir PDF');
  if (typeof File !== 'undefined' && navigator.share && navigator.canShare) {
    const files = [new File([blob], fileName, { type: 'application/pdf' })];
    if (navigator.canShare({ files })) {
      const share = document.createElement('button');
      add(share, 'Compartir');
      share.onclick = async () => {
        try { await navigator.share({ files }); }
        catch (error) {
          if ((error as Error).name !== 'AbortError') note.textContent = 'No se pudo compartir. Prueba Guardar PDF o Abrir PDF.';
        }
      };
    }
  }
  const close = document.createElement('button');
  add(close, 'Cerrar');
  const cleanup = () => {
    dialog.remove();
    setTimeout(() => URL.revokeObjectURL(url), 120000);
  };
  close.onclick = () => typeof dialog.close === 'function' ? dialog.close() : cleanup();
  dialog.onclose = cleanup;
  document.body.appendChild(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}
