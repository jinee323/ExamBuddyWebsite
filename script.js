
// Shared JavaScript for all Exam Buddy pages

document.addEventListener('DOMContentLoaded', () => {

  const page = document.body.dataset.page;

  // Set current year
  const yearElement = document.getElementById('year');

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Navigation
  const menuToggle = document.getElementById('menuToggle');
  const siteLinks = document.getElementById('siteLinks');

  const navLinks = document.querySelectorAll('#siteLinks a');

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  if (menuToggle && siteLinks) {

    menuToggle.addEventListener('click', () => {

      const open = siteLinks.classList.toggle('open');

      menuToggle.setAttribute('aria-expanded', String(open));

      menuToggle.setAttribute(
          'aria-label',
          open ? 'Close navigation' : 'Open navigation'
      );

      menuToggle.textContent = open ? '✕' : '☰';
    });

    navLinks.forEach(link => {

      link.addEventListener('click', () => {

        siteLinks.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');

        menuToggle.textContent = '☰';
      });

    });
  }


  // Product page: stationery item descriptions
  document.querySelectorAll('.item[data-detail]').forEach(item => {

    item.addEventListener('click', () => {

      document.querySelectorAll('.item[data-detail]')
          .forEach(x => x.classList.remove('selected'));

      item.classList.add('selected');

      const detail = document.getElementById('itemDetail');

      if (detail) {

        detail.textContent = item.dataset.detail;

        detail.classList.remove('detail-pop');

        void detail.offsetWidth;

        detail.classList.add('detail-pop');
      }

    });

  });


  // Back to top button
  const backTop = document.getElementById('backTop');

  if (backTop) {

    window.addEventListener('scroll', () => {

      if (window.scrollY > 300) {
        backTop.classList.add('show');
      } else {
        backTop.classList.remove('show');
      }

    });

    backTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

  }


  // Order page: quantity and price calculation
  const price = 5;

  const quantityInput = document.getElementById('quantity');

  if (quantityInput) {

    const totalElement = document.getElementById('total');
    const orderPreview = document.getElementById('orderPreview');

    const minusButton = document.getElementById('minusQty');
    const plusButton = document.getElementById('plusQty');

    const updateTotal = () => {

      const qty = Math.max(
          1,
          parseInt(quantityInput.value, 10) || 1
      );

      quantityInput.value = qty;

      const total = (qty * price).toFixed(2);

      if (totalElement) {
        totalElement.textContent = total;
      }

      if (orderPreview) {
        orderPreview.textContent =
            `Your order: ${qty} Exam Buddy kit${qty === 1 ? '' : 's'} · RM${total}`;
      }

    };

    quantityInput.addEventListener('input', updateTotal);

    if (minusButton) {
      minusButton.addEventListener('click', () => {

        quantityInput.value = Math.max(
            1,
            (parseInt(quantityInput.value, 10) || 1) - 1
        );

        updateTotal();
      });
    }

    if (plusButton) {
      plusButton.addEventListener('click', () => {

        quantityInput.value =
            (parseInt(quantityInput.value, 10) || 1) + 1;

        updateTotal();
      });
    }

    updateTotal();


    // WhatsApp order button
    const orderButton = document.getElementById('orderButton');

    if (orderButton) {

      orderButton.addEventListener('click', () => {

        const phone = 'YOUR_WHATSAPP_NUMBER';

        if (phone === 'YOUR_WHATSAPP_NUMBER') {
          alert('Please add your WhatsApp number in script.js before accepting orders.');
          return;
        }

        const customerElement = document.getElementById('customer');
        const detailsElement = document.getElementById('details');

        const name = customerElement
            ? customerElement.value.trim() || 'Not provided'
            : 'Not provided';

        const qty = Math.max(
            1,
            parseInt(quantityInput.value, 10) || 1
        );

        const note = detailsElement
            ? detailsElement.value.trim() || 'None'
            : 'None';

        const total = (qty * price).toFixed(2);

        const message =
            `Hello Exam Buddy! I would like to order:\n` +
            `Name: ${name}\n` +
            `Quantity: ${qty}\n` +
            `Total: RM${total}\n` +
            `Note: ${note}`;

        window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
            '_blank',
            'noopener,noreferrer'
        );

      });

    }

  }


  // Reveal animation
  const revealItems = document.querySelectorAll(
      '.page-main .wrap > *'
  );

  if (
      'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.08
    });

    revealItems.forEach(element => {

      element.classList.add('reveal');

      observer.observe(element);

    });

  } else {

    revealItems.forEach(element => {
      element.classList.add('visible');
    });

  }

});
