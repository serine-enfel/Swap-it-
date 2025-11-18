let messagesContainer;

window.addEventListener('DOMContentLoaded',()=>{
    const data =JSON.parse(localStorage.getItem('chatData'));
    if(!data)return;

     //we set profile name and picture
  document.querySelector('.recieverProfileName').textContent = data.name;
  document.querySelector('.messageProfilepic').src = data.pic;




    const sendBtn = document.querySelector('.sendMessageButton');
     const messageArea = document.querySelector('.messageArea');
    messagesContainer = document.querySelector('.messagesContainer');

  sendBtn.addEventListener('click', sendmessage);

    messageArea.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { // Enter key pressed
    e.preventDefault(); // prevent newline
    sendmessage();
  }
});


//sendimg images

const imageInput = document.getElementById('imageInput');

imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' +
                    now.getMinutes().toString().padStart(2, '0');

    const msgDiv = document.createElement('div');
    msgDiv.classList.add('messageSent');

    msgDiv.innerHTML = `
      <img src="${reader.result}" class="sentImage">
      <span class="messagedTime">${timeStr}</span>
    `;

    messagesContainer.appendChild(msgDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  };

  reader.readAsDataURL(file);

  // Reset input so same image can be selected again
  imageInput.value = "";
});


function sendmessage(){

 const text = messageArea.value.trim();
    if (!text) return;
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' +
                    now.getMinutes().toString().padStart(2, '0');

    // Create message element
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('messageSent');
    msgDiv.innerHTML = `
      <p class="messageText sent">${text}</p>
      <span class="messagedTime">${timeStr}</span>
    `;
    messagesContainer.appendChild(msgDiv);

    //to scroll to buttom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    messageArea.value = '';

  }});
