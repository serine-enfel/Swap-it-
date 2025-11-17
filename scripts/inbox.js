const gochatBtns = document.querySelectorAll('.gochat');

gochatBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const inboxBox = btn.closest('.inboxBox');
    
    // Extract data from this inbox
    const profileName = inboxBox.querySelector('.profileName').textContent;
    const profilePic = inboxBox.querySelector('.inboxProfilePic').src;

    localStorage.setItem('chatData', JSON.stringify({
      name: profileName,
      pic: profilePic
    }));
     window.location.href = 'messaging-pages/chat.html';
});
});




const inboxBoxes = document.querySelectorAll('.inboxBox');

document.addEventListener('click', (e) => {
  let clickedMenu = e.target.closest('.meatballMenu');

  inboxBoxes.forEach(box => {
    const dropdown = box.querySelector('.inboxdropDownList');
    
    if (box.contains(e.target)) {
      // Toggle only if the clicked target is the menu inside this box
      if (clickedMenu && box.contains(clickedMenu)) {
        dropdown.classList.toggle('show');
      }
    } else {
      // Clicked outside this box, close the dropdown
      dropdown.classList.remove('show');
    }
  });
});

const lastMessages = document.querySelectorAll('.lastmessage');
const maxChars = 20; // number of characters to show

lastMessages.forEach(msg => {
  const fullText = msg.textContent;
  if (fullText.length > maxChars) {
    msg.textContent = fullText.slice(0, maxChars) + '...';
  }
});

