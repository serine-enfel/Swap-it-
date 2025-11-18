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



//disable the button 






document.addEventListener('DOMContentLoaded', function () {

    // Change this to true when user logs in
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    // For testing right now:
    // const isLoggedIn = false;

    const btn = document.getElementById('proposeSwapBtn');

    if (!isLoggedIn) {
        // Make it look disabled and grey
        btn.classList.add('disabled-swap');
        btn.disabled = true;

    } else {
        // User is logged in → make sure it's fully enabled
        btn.classList.remove('disabled-swap');
        btn.disabled = false;
    }
});