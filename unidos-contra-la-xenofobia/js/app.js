(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
      menuButton.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
      menuButton.textContent = '☰';
    }));
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Mural local: los mensajes se guardan solo en este navegador, no se publican en internet.
  const form = document.querySelector('#commitment-form');
  const wall = document.querySelector('#message-wall');
  const storageKey = 'unidos-xenofobia-mensajes-v1';
  const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  const getMessages = () => {
    try { return JSON.parse(localStorage.getItem(storageKey) || '[]'); }
    catch { return []; }
  };
  const renderMessages = () => {
    if (!wall) return;
    const messages = getMessages();
    if (!messages.length) {
      wall.innerHTML = '<div class="empty-wall">Todavía no hay compromisos en este navegador. ¡Puedes escribir el primero!</div>';
      return;
    }
    wall.innerHTML = messages.slice(0, 8).map(item => `
      <article class="wall-item">
        <p>“${escapeHTML(item.message)}”</p>
        <strong>— ${escapeHTML(item.name || 'Una persona comprometida')}</strong>
      </article>`).join('');
  };
  if (form) {
    renderMessages();
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = form.elements.name.value.trim().slice(0, 30);
      const message = form.elements.message.value.trim().slice(0, 240);
      const feedback = form.querySelector('.form-message');
      if (message.length < 8) {
        feedback.textContent = 'Escribe un mensaje de al menos 8 caracteres.';
        return;
      }
      const messages = getMessages();
      messages.unshift({ name, message });
      try {
        localStorage.setItem(storageKey, JSON.stringify(messages.slice(0, 8)));
        form.reset();
        feedback.textContent = '¡Gracias por tu compromiso! Se guardó en este navegador.';
        renderMessages();
      } catch {
        feedback.textContent = 'No se pudo guardar el mensaje. Revisa la configuración del navegador.';
      }
    });
  }

  // Generador QR: requiere conexión a internet para cargar la pequeña librería QRCode.js.
  const qrForm = document.querySelector('#qr-form');
  const qrOutput = document.querySelector('#qr-output');
  let qrLibraryPromise;
  const loadQrLibrary = () => {
    if (window.QRCode) return Promise.resolve();
    if (!qrLibraryPromise) qrLibraryPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
      script.onload = resolve;
      script.onerror = () => reject(new Error('No se pudo cargar el generador QR.'));
      document.head.appendChild(script);
    });
    return qrLibraryPromise;
  };
  if (qrForm && qrOutput) {
    qrForm.addEventListener('submit', async event => {
      event.preventDefault();
      const input = qrForm.elements.publicUrl;
      const feedback = qrForm.querySelector('.form-message');
      let url;
      try {
        url = new URL(input.value.trim());
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Protocolo inválido');
      } catch {
        feedback.textContent = 'Pega una dirección pública completa que comience con https://';
        return;
      }
      try {
        await loadQrLibrary();
        qrOutput.innerHTML = '';
        new QRCode(qrOutput, { text: url.href, width: 220, height: 220, colorDark: '#102653', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.H });
        feedback.textContent = '¡QR creado! Escanéalo con la cámara de un celular para probarlo.';
      } catch (error) {
        feedback.textContent = error.message || 'No se pudo crear el QR.';
      }
    });
  }
})();
