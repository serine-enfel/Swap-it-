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

const container = document.querySelectorAll('.inboxBox');


container.forEach(box => {
    const deleteBtn = box.querySelector('.delete'); // grab the delete link
    if (!deleteBtn) return; // skip if it doesn't exist

    deleteBtn.addEventListener('click', (e) => {
        e.preventDefault(); // prevent page jump
        box.remove(); // remove the inbox box
        checkempty();
    });
});





function checkempty() {
    const inboxes = document.querySelectorAll('.inboxBox'); // get current inboxes
    if (inboxes.length === 0) {
        document.querySelector('.inboxes').innerHTML = "<p class=\"noinbox\">No inbox yet!</p>";

    }
}