// Shared JavaScript for all Exam Buddy pages
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById('menuToggle');
  const siteLinks = document.getElementById('siteLinks');
  const navLinks = document.querySelectorAll('#siteLinks a');
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.page === page));
  if (menuToggle && siteLinks) {
    menuToggle.addEventListener('click', () => {
      const open = siteLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuToggle.textContent = open ? '✕' : '☰';
    });
    navLinks.forEach(link => link.addEventListener('click', () => {
      siteLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      menuToggle.textContent = '☰';
    }));
  }

  const backTop = document.getElementById('backTop');
  if (backTop) {
    window.addEventListener('scroll', () => backTop.classList.toggle('show', window.scrollY > 300));
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const price = 5;
  const productQuantity = document.getElementById('productQuantity');
  const productTotal = document.getElementById('productTotal');
  const productOrderButton = document.getElementById('productOrderButton');
  if (productQuantity && productTotal) {
    const updateProductTotal = () => {
      const qty = Math.min(99, Math.max(1, parseInt(productQuantity.value, 10) || 1));
      productQuantity.value = qty;
      productTotal.textContent = `RM${(qty * price).toFixed(2)}`;
      if (productOrderButton) productOrderButton.href = `order.html?quantity=${qty}`;
    };
    document.getElementById('productMinus')?.addEventListener('click', () => { productQuantity.value = Math.max(1, (parseInt(productQuantity.value, 10) || 1) - 1); updateProductTotal(); });
    document.getElementById('productPlus')?.addEventListener('click', () => { productQuantity.value = Math.min(99, (parseInt(productQuantity.value, 10) || 1) + 1); updateProductTotal(); });
    productQuantity.addEventListener('input', updateProductTotal);
    updateProductTotal();
  }

  const quantityInput = document.getElementById('quantity');
  if (quantityInput) {
    const selected = new URLSearchParams(window.location.search).get('quantity');
    if (selected) quantityInput.value = Math.min(99, Math.max(1, parseInt(selected, 10) || 1));
    const totalElement = document.getElementById('total');
    const preview = document.getElementById('orderPreview');
    const updateTotal = () => {
      const qty = Math.min(99, Math.max(1, parseInt(quantityInput.value, 10) || 1));
      quantityInput.value = qty;
      const total = (qty * price).toFixed(2);
      if (totalElement) totalElement.textContent = total;
      if (preview) preview.textContent = `Your order: ${qty} Exam Buddy kit${qty === 1 ? '' : 's'} · RM${total}`;
    };
    quantityInput.addEventListener('input', updateTotal);
    document.getElementById('minusQty')?.addEventListener('click', () => { quantityInput.value = Math.max(1, (parseInt(quantityInput.value, 10) || 1) - 1); updateTotal(); });
    document.getElementById('plusQty')?.addEventListener('click', () => { quantityInput.value = Math.min(99, (parseInt(quantityInput.value, 10) || 1) + 1); updateTotal(); });
    updateTotal();

    document.getElementById('orderButton')?.addEventListener('click', () => {
      const phone = '60189577793';
      if (phone === 'YOUR_WHATSAPP_NUMBER') { alert('Please add your WhatsApp number in script.js before accepting orders.'); return; }
      const name = document.getElementById('customer')?.value.trim() || 'Not provided';
      const note = document.getElementById('details')?.value.trim() || 'None';
      const qty = Math.min(99, Math.max(1, parseInt(quantityInput.value, 10) || 1));
      const message = `Hello Exam Buddy! I would like to order:
Name: ${name}
Quantity: ${qty}
Total: RM${(qty * price).toFixed(2)}
Note: ${note}`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }

  const revealItems = document.querySelectorAll('.page-main .wrap > *');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    revealItems.forEach(element => { element.classList.add('reveal'); observer.observe(element); });
  } else revealItems.forEach(element => element.classList.add('visible'));
});
