  let myListings = [
      {
        title: "Recyclable cardboard boxes",
        category: "paper",
        price: "$10 / 10Kg",
        weight: "200kg",
        description: "Small cardboard boxes used for clothes packaging with size: 30 cm, 20 cm, 10 cm .",
        img: "https://images.unsplash.com/photo-1595246135406-803418233494?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" },
       
        { title: "Grey fabric",
        category: "textile",
        price: "$100 / ton",
        weight: "600kg",
        description: "Durable recycled plastic sheets suitable for industrial reuse.",
        img: "https://images.unsplash.com/photo-1642761724824-cea70f39ee4d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070 " },
      
        {title: "Jean fabric",
        category: "textile", 
        price: "$100 / ton",
        weight: "600kg",
        description: "Original blue jeans fabric.",
        img: "https://images.unsplash.com/photo-1645859724073-d9bff094b1c7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074"},
       
        {title: "t-shirts",
        category: "textile",
        price: "$100 / ton",
        weight: "600kg",
        description: "Large simple t-shirs with thin materia lwith the colors white, grey, black .",
        img: "https://images.unsplash.com/photo-1537274942065-eda9d00a6293?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" },
      
        { title: "Colorful fabric ",
        category: "textile",
        price: "$100 / ton",
        weight: "600kg",
        description: "Colorful printed fabric .",
        img: "https://plus.unsplash.com/premium_photo-1673298260591-7000cd0b2f79?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"}
      ];
    let editIndex = null;

    const container = document.getElementById('myListingContainer');
    const countDisplay = document.getElementById('listingCount');

    function renderListings() {
      container.innerHTML = '';
      myListings.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <img src="${item.img}" alt="${item.title}">
          <div class="card-content">
            <h3>${item.title}</h3>
            <p><b>Weight:</b> ${item.weight}</p>
            <p><b>Category:</b> ${item.category}</p>
            <p><b>Price:</b> ${item.price}</p>
            <p>${item.description}</p>
            <div class="buttons">
              <button onclick="editListing(${index})">Edit</button>
              <button onclick="deleteListing(${index})">Delete</button>
            </div>
          </div>`;
        container.appendChild(card);
      });
      countDisplay.textContent = myListings.length;
      if (myListings.length === 0) {
  container.innerHTML = '<p style="text-align:center;">No listings yet. Add your first one!</p>';
   }
    }

    function openAddModal() {
      editIndex = null;
      document.getElementById('modalTitle').textContent = 'Add Listing';
      document.getElementById('title').value = '';
      document.getElementById('category').value='';
      document.getElementById('price').value = '';
      document.getElementById('weight').value = '';
      document.getElementById('desc').value = '';
      document.getElementById('img').value = '';
      document.getElementById('listingModal').style.display = 'flex';
    }

    function editListing(index) {
      const item = myListings[index];
      editIndex = index;
      document.getElementById('modalTitle').textContent = 'Edit Listing';
      document.getElementById('title').value = item.title;
      document.getElementById('category').value = item.category;
      document.getElementById('price').value = item.price;
      document.getElementById('weight').value = item.weight;
      document.getElementById('desc').value = item.description;
      document.getElementById('img').value = item.img;
      document.getElementById('listingModal').style.display = 'flex';
    }

    function deleteListing(index) {
      if (confirm('Are you sure you want to delete this listing?')) {
        myListings.splice(index, 1);
        renderListings();
      }
    }

    function saveListing() {
      const title = document.getElementById('title').value;
      const price = document.getElementById('price').value;
      const weight = document.getElementById('weight').value;
      const desc = document.getElementById('desc').value;
      const img = document.getElementById('img').value;

      const listing = { title, price, weight, description: desc, img };

      if (editIndex !== null) {
        myListings[editIndex] = listing;
      } else {
        myListings.push(listing);
      }

      closeModal();
      renderListings();
      alert('Listing saved successfully!');
    }

    function closeModal() {
      document.getElementById('listingModal').style.display = 'none';
    }
    
    
    renderListings();
  