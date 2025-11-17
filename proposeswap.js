document.addEventListener('DOMContentLoaded', () => {
  const proposeSwapBtn = document.getElementById('proposeSwapBtn');
  const swapModal = document.getElementById('swapModal');
  const successModal = document.getElementById('successModal');
  const cancelBtn = document.getElementById('cancelBtn');
  const confirmSwapBtn = document.getElementById('confirmSwapBtn');
  const successOkBtn = document.getElementById('successOkBtn');
  const itemCards = document.querySelectorAll('.swap-item-card');

  let selectedItems = [];

  proposeSwapBtn.addEventListener('click', () => {
    swapModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeModal = (modal) => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  cancelBtn.addEventListener('click', () => closeModal(swapModal));
  successOkBtn.addEventListener('click', () => closeModal(successModal));

  [swapModal, successModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  itemCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.item;
      card.classList.toggle('selected');
      if (card.classList.contains('selected') && !selectedItems.includes(id)) {
        selectedItems.push(id);
      } else {
        selectedItems = selectedItems.filter(i => i !== id);
      }
    });
  });

  confirmSwapBtn.addEventListener('click', () => {
    if (selectedItems.length === 0) {
      alert('Please select at least one item!');
      return;
    }
    closeModal(swapModal);
    setTimeout(() => successModal.classList.add('active'), 300);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (successModal.classList.contains('active')) closeModal(successModal);
      else if (swapModal.classList.contains('active')) closeModal(swapModal);
    }
  });
});





document.addEventListener('DOMContentLoaded', function () {
  const isLoggedIn = false;   // ← change to true to test logged-in

  // When real login is ready, replace the line above with:
  // const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';

  document.querySelectorAll('.propose-swap-btn[data-requires-login="true"]').forEach(btn => {
    if (!isLoggedIn) {
      btn.classList.add('disabled');
      btn.disabled = true;
      btn.style.pointerEvents = 'auto';   // still allows our custom click

      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        alert('You need to create a profile and log in to propose a swap!');
      });
    }
  });
});