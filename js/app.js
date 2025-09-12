document.addEventListener('DOMContentLoaded', () => {
  console.log("Lost & Found App Loaded");

  // ===============================
  // LocalStorage: Users & Posts
  // ===============================
  let lf_users = JSON.parse(localStorage.getItem('lf_users')) || [];
  let lf_currentUser = JSON.parse(localStorage.getItem('lf_currentUser')) || null;
  let allPosts = JSON.parse(localStorage.getItem('allPosts'));
  if(!allPosts || allPosts.length === 0){
      allPosts = [
          {type:"lost", title:"Lost Wallet", desc:"Black leather wallet lost near bus stop.", img:"images/wallet.png", category:"Wallet", contact:"01XXXXXXXXX"},
          {type:"lost", title:"Lost Phone", desc:"Samsung Galaxy S21 lost in university campus.", img:"images/phone.png", category:"Mobile", contact:"01XXXXXXXXX"},
          {type:"found", title:"Found Wallet", desc:"Found a black leather wallet near bus stop.", img:"images/wallet.png", category:"Wallet", contact:"01XXXXXXXXX"},
          {type:"found", title:"Found Phone", desc:"Samsung Galaxy S21 found in university campus.", img:"images/phone.png", category:"Mobile", contact:"01XXXXXXXXX"}
      ];
      localStorage.setItem('allPosts', JSON.stringify(allPosts));
 }

  // ===============================
  // Footer Year
  // ===============================
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // ===============================
  // Navbar / Hero Buttons
  // ===============================
  const signupURL = 'accounts/signup.html';
  const loginURL = 'accounts/login.html';
  const post_found = 'posts/post_found.html';
  const post_lost = 'posts/post_lost.html';

  document.getElementById('nav-post-lost')?.addEventListener('click', e => { e.preventDefault(); window.location.href = post_lost; });
  document.getElementById('nav-post-found')?.addEventListener('click', e => { e.preventDefault(); window.location.href = post_found; });
  document.getElementById('heroLostBtn')?.addEventListener('click', e => { e.preventDefault(); window.location.href = signupURL; });
  document.getElementById('heroFoundBtn')?.addEventListener('click', e => { e.preventDefault(); window.location.href = signupURL; });
  document.getElementById('signupBtnNavbar')?.addEventListener('click', () => window.location.href = signupURL);
  document.getElementById('loginBtnNavbar')?.addEventListener('click', () => window.location.href = loginURL);

  // ===============================
  // Posts Container
  // ===============================
  const container = document.getElementById('postsContainer') || document.getElementById('found-posts') || document.getElementById('lost-posts');

  // ===============================
  // Render Posts Function
  // ===============================
  function renderPosts(posts) {
    if(!container) return;
    container.innerHTML = '';
    if(posts.length === 0){
      container.innerHTML = '<p class="text-center fw-bold">No results found!</p>';
      return;
    }
    posts.forEach(p => {
      const card = document.createElement('div');
      card.className = 'col-md-4 mb-3 fade-in';
      card.innerHTML = `
        <div class="card h-100 shadow-lg border-0">
          <img src="${p.img}" class="card-img-top rounded-top" alt="${p.title}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold">${p.type.charAt(0).toUpperCase()+p.type.slice(1)}: ${p.title}</h5>
            <p class="card-text text-truncate">${p.desc} Contact: ${p.contact}</p>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div>
                <span class="badge ${p.type==='lost'?'bg-danger':'bg-success'}">${p.type.charAt(0).toUpperCase()+p.type.slice(1)}</span>
                <span class="badge bg-info text-dark">${p.category}</span>
              </div>
              <div>
                <button class="btn btn-sm btn-outline-primary view-details-btn">View</button>
                <button class="btn btn-sm btn-success contact-btn">Contact</button>
              </div>
            </div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // ===============================
  // Initial Render
  // ===============================
  const path = window.location.pathname;
  if(path.includes('home.html') || path === '/' || path.includes('index.html')){
    renderPosts(allPosts);
  } else if(path.includes('post_lost.html')){
    renderPosts(allPosts.filter(p => p.type==='lost'));
  } else if(path.includes('post_found.html')){
    renderPosts(allPosts.filter(p => p.type==='found'));
  }

  // ===============================
  // Search + Filter Function
  // ===============================
  function filterPosts() {
    const query = document.getElementById('topSearch')?.value.toLowerCase();
    const category = document.getElementById('filterCategory')?.value.toLowerCase();
    const color = document.getElementById('filterColor')?.value.toLowerCase();
    const location = document.getElementById('filterLocation')?.value.toLowerCase();

    const filtered = allPosts.filter(p => {
      const matchesSearch = !query || p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
      const matchesCategory = !category || p.category.toLowerCase() === category;
      const matchesColor = !color || p.desc.toLowerCase().includes(color);
      const matchesLocation = !location || p.desc.toLowerCase().includes(location);
      return matchesSearch && matchesCategory && matchesColor && matchesLocation;
    });

    renderPosts(filtered);
  }

  // ===============================
  // Navbar Search
  // ===============================
  document.getElementById('topSearchBtn')?.addEventListener('click', filterPosts);
  document.getElementById('topSearch')?.addEventListener('keypress', e => { if(e.key==='Enter'){ e.preventDefault(); filterPosts(); } });

  // ===============================
  // Filter Buttons
  // ===============================
  document.getElementById('btnFilter')?.addEventListener('click', filterPosts);
  document.getElementById('btnClearFilter')?.addEventListener('click', () => {
    document.getElementById('topSearch').value = '';
    document.getElementById('filterCategory').value = '';
    document.getElementById('filterColor').value = '';
    document.getElementById('filterLocation').value = '';
    renderPosts(allPosts);
  });

  // ===============================
  // Counters Animation
  // ===============================
  document.querySelectorAll('.counter').forEach(counter => {
    let target = +counter.getAttribute('data-target');
    let count = 0;
    let step = Math.ceil(target/100);
    const update = () => {
      if(count<target){
        count+=step;
        counter.textContent = count;
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });

  // ===============================
  // Fade-in Animation
  // ===============================
  const faders = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('show');
    });
  });
  faders.forEach(fader => observer.observe(fader));

});
