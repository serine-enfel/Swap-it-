window.addEventListener('DOMContentLoaded',()=>{
    const data =JSON.parse(localStorage.getItem('chatData'));
    if(!data)return;

     //we set profile name and picture
  document.querySelector('.recieverProfileName').textContent = data.name;
  document.querySelector('.messageProfilepic').src = data.pic;




    const sendBtn = document.querySelector('.sendMessageButton');
     const messageArea = document.querySelector('.messageArea');
    const messagesContainer = document.querySelector('.messagesContainer'); 

  sendBtn.addEventListener('click', () => {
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

  });
});