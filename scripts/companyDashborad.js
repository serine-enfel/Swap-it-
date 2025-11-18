  const listings = [ 
      {title: "Aluminum Cans", company: "EcoMetals Ltd.", price: "$120 / ton", weight: "500kg", description: "Clean, sorted aluminum cans ready for recycling.", category: "metal", img: "https://images.unsplash.com/photo-1701055941822-bec7e28a65f9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"}, 
      {title: "Plastic Bottles" ,company: "GreenPlast Inc.", price: "$90 / ton", weight: "700kg", description: "Transparent PET bottles compacted and cleaned.", category: "plastic", img: "https://images.unsplash.com/photo-1571727153934-b9e0059b7ab2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074"}, 
      {title: "Cardboard Boxes", company: "ReBox SA", price: "$50 / ton", weight: "1.2 tons", description: "Flattened cardboard waste, dry and sorted.", category: "paper", img: "https://images.unsplash.com/photo-1602140993159-0667b11ec4a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331"}, 
      {title: "Broken Glass", company: "GlassCycle", price: "$40 / ton", weight: "800kg", description: "Clear and colored glass separated and crushed.", category: "glass", img: "https://images.unsplash.com/photo-1715739939633-5f6b3db4864c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"},
      {title: "Old Circuit Boards", company: "E-Tech Waste", price: "$210 / ton", weight: "400kg", description: "Electronic waste containing gold, copper and other materials.", category: "electronics", img: "https://images.unsplash.com/photo-1672689933227-2ce1249c46a9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1073"}, 
      {title: "Plastic Pallets", company: "EcoFlow Logistics", price: "$110 / ton", weight: "950kg", description: "Reusable plastic pallets for industrial packaging.", category: "plastic", img: "https://images.unsplash.com/photo-1600333859911-ed8ec581f7d9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"}, 
      {title: "Old blue textile", company: "Atelier Nine", price: "§120 / ton ", weight: "2 tons", description: "Pile of old usable blue textile.", category: "textile", img: "https://plus.unsplash.com/premium_photo-1674651649361-43a51600293a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"},  
   ];

    const container = document.getElementById('listingContainer');
    const searchInput = document.getElementById('search');
    const categorySelect = document.getElementById('category');

    function displayListings(filter = 'all', search = '') {
      container.innerHTML = '';
      listings
        .filter(item => (filter === 'all' || item.category === filter) && item.title.toLowerCase().includes(search.toLowerCase()))
        .forEach(item => {
          const card = document.createElement('div');
          card.className = 'card';
          card.innerHTML = `
            <img src="${item.img}" alt="${item.title}">
            <div class="card-content">
              <h3>${item.title}</h3>
              <p><b>Category:</b> ${item.category}</p>
              <p><b>Company:</b> ${item.company}</p>
              <p><b>Weight:</b> ${item.weight}</p>
              <p><b>Price:</b> ${item.price}</p>
              <div class="buttons">
                <button>Buy</button>
                <button>Contact</button>
              </div>
            </div>`;
          card.onclick = () => openPreview(item);
          container.appendChild(card);
        });
    }

    function openPreview(item) {
      const modal = document.getElementById('previewModal');
      const content = document.getElementById('previewContent');
      content.innerHTML = `
        <span class="close" onclick="closeModal('previewModal')">&times;</span>
        <img src="${item.img}" alt="${item.title}">
        <h2>${item.title}</h2>
        <p><b>Category:</b> ${item.category}</p>
        <p><b>Company:</b> ${item.company}</p>
        <p><b>Weight:</b> ${item.weight}</p>
        <p><b>Price:</b> ${item.price}</p>
        <p>${item.description}</p>
        <button>Buy</button> <button>Contact Seller</button>`;
      modal.style.display = 'flex';
    }

    function closeModal(id) {
      document.getElementById(id).style.display = 'none';
    }

    function openAddModal() {
      document.getElementById('addModal').style.display = 'flex';
    }

    function saveListing() {
      const newListing = {
        title: document.getElementById('title').value,
        company: document.getElementById('company').value,
        price: document.getElementById('price').value,
        weight: document.getElementById('weight').value,
        description: document.getElementById('desc').value,
        img: document.getElementById('img').value,
        category: "general"
      };
      listings.push(newListing);
      displayListings();
      closeModal('addModal');
      alert("Listing added successfully!");
    }

    searchInput.addEventListener('input', () => displayListings(categorySelect.value, searchInput.value));
    categorySelect.addEventListener('change', () => displayListings(categorySelect.value, searchInput.value));
    displayListings();

    // Animated counters
    const counters = [document.getElementById('counter1'), document.getElementById('counter2'), document.getElementById('counter3')];
    const goals = [45, 1250, 28];
    counters.forEach((c, i) => {
      let count = 0;
      const interval = setInterval(() => {
        if (count < goals[i]) {
          count++;
          c.textContent = count;
        } else clearInterval(interval);
      }, 50);
    });