document.addEventListener('click', (e) => {

  const menu = e.target.closest('.meatballMenu');

   // Close all open dropdowns first
  document.querySelectorAll('.dropDownList.show').forEach(dropdown => {
    // If we clicked inside this dropdown or its menu, keep it open
    if (!dropdown.contains(e.target) && !dropdown.closest('.meatballMenu')) {
      dropdown.classList.remove('show');
    }
  });


  if (menu) {
    const comment = menu.closest('.comment');
    const dropdown = comment.querySelector('.dropDownList');
    dropdown.classList.toggle('show');
  }
  
});

const comment = document.querySelector("#comments");
const inputcomment = document.querySelector('.newcomment');
const textareaComment = inputcomment.querySelector('#comment');
const commentButton = inputcomment.querySelector('.sendCommentButton')


commentButton.addEventListener('click',(event)=>{
 event.preventDefault(); 

 const commentText = textareaComment.value.trim();
 if (commentText){
    const now = new Date();
    const date = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

     const html = `
    <article class="comment">
      <div class="profile">
        <div class="commenterInfo">
          <img class="comment_profile_pic" src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="Profile Picture">
          <h3>someone</h3>
        </div>
        <div class="meatballMenu">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
      </div>

      <p>${commentText}</p>
      <div class="commentTime">
        <small>Posted on ${date}</small>
        <small>${time}</small>
      </div>
      <div class="dropDownList">
        <a class="dropDownitem" href="#">report</a>
      </div>
    </article>`;

    comment.insertAdjacentHTML('afterbegin',html);
    textareaComment.value = ""; // clear textarea
 }
});
textareaComment.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { // Enter key pressed
    e.preventDefault(); // prevent newline
    commentButton.click(); // trigger the click event
  }
});

