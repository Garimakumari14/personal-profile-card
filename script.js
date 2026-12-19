(() => {
      const root = document.documentElement;
      const toggle = document.getElementById('themeToggle');
      const card = document.querySelector('.card');
      const icon = document.getElementById('themeIcon');
      const label = document.getElementById('themeLabel');
      const toast = document.getElementById('toast');
      let toastTimer;
      const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
      const moon = '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>';
      function setTheme(theme) {
        const dark = theme === 'dark';
        root.dataset.theme = dark ? 'dark' : 'light';
        icon.innerHTML = dark ? moon : sun;
        label.textContent = dark ? 'Dark mode' : 'Light mode';
        toggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
        document.querySelector('meta[name="theme-color"]').content = dark ? '#10131a' : '#f5f6f8';
        try { localStorage.setItem('profile-theme', dark ? 'dark' : 'light'); } catch (_) { /* Storage can be unavailable in private contexts. */ }
      }
      let savedTheme = null;
      try { savedTheme = localStorage.getItem('profile-theme'); } catch (_) { /* Keep the light default. */ }
      setTheme(savedTheme === 'dark' ? 'dark' : 'light');
      card.addEventListener('animationend', (event) => {
        if (event.animationName === 'theme-flip') card.classList.remove('is-flipping');
      });
      toggle.addEventListener('click', () => {
        setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
        card.classList.remove('is-flipping');
        void card.offsetWidth;
        card.classList.add('is-flipping');
      });

      function announce(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
      }
      
      document.getElementById('copyEmail').addEventListener('click', async () => {
        const email = 'garimakumari2006@gmail.com';
        try {
          if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
          else {
            const field = document.createElement('textarea');
            field.value = email; field.setAttribute('readonly', '');
            field.style.position = 'fixed'; field.style.opacity = '0';
            document.body.appendChild(field); field.select();
            const copied = document.execCommand('copy'); field.remove();
            if (!copied) throw new Error('Clipboard unavailable');
          }
          announce('Email copied to clipboard');
        } catch (_) { announce('Copy unavailable — garimakumari2006@gmail.com'); }
      });
      const time = document.getElementById('localTime');
      const zone = document.getElementById('timeZone');
      const formatter = new Intl.DateTimeFormat(undefined, { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false, timeZoneName:'short' });
      function updateClock() {
        const parts = formatter.formatToParts(new Date());
        time.textContent = `${parts.find(p => p.type === 'hour').value}:${parts.find(p => p.type === 'minute').value}:${parts.find(p => p.type === 'second').value}`;
        zone.textContent = parts.find(p => p.type === 'timeZoneName')?.value || '';
      }
      updateClock(); setInterval(updateClock, 1000);
    })();
