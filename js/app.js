document.addEventListener('DOMContentLoaded', () => {
  console.log('Lost & Found frontend — Enhanced UI Loaded');

  // =======================
  // LocalStorage Users Setup
  // =======================
  let lf_users = JSON.parse(localStorage.getItem('lf_users')) || [];
  let lf_currentUser = JSON.parse(localStorage.getItem('lf_currentUser')) || null;

  // =======================
  // Set year in footer
  // =======================
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // =======================
  // Navbar / Hero Buttons redirect
  // =======================
  const signupURL = 'accounts/signup.html';
  const loginURL = 'accounts/login.html';

  const post_found = 'posts/post_found.html';
  const post_lost = 'posts/post_lost.html';

  document.getElementById('nav-post-lost')?.addEventListener('click', e => {
    e.preventDefault();
    window.location.href = post_lost;
  });
  document.getElementById('nav-post-found')?.addEventListener('click', e => {
    e.preventDefault();
    window.location.href = post_found;
  });
  document.getElementById('heroLostBtn')?.addEventListener('click', e => {
    e.preventDefault();
    window.location.href = signupURL;
  });
  document.getElementById('heroFoundBtn')?.addEventListener('click', e => {
    e.preventDefault();
    window.location.href = signupURL;
  });
  document.getElementById('signupBtnNavbar')?.addEventListener('click', () => {
    window.location.href = signupURL;
  });
  document.getElementById('loginBtnNavbar')?.addEventListener('click', () => {
    window.location.href = loginURL;
  });

  // =======================
  // Top search alert
  // =======================
  document.getElementById('topSearchBtn')?.addEventListener('click', () => {
    alert('Search feature আসবে Step 5 এ। এখন ফিল্টার দিয়ে চেষ্টা করুন।');
  });

  // =======================
  // Post Modal (Step 3)
  // =======================
  const postModalEl = document.getElementById('postModal');
  const postModal = postModalEl ? new bootstrap.Modal(postModalEl) : null;
  document.getElementById('btnCreatePost')?.addEventListener('click', () => postModal?.show());

  // =======================
  // Image preview for post
  // =======================
  const postForm = document.getElementById('postForm');
  const imageInput = postForm?.querySelector('[name="images"]');
  const imagePreview = document.getElementById('imagePreview');
  if(imageInput && imagePreview){
    imageInput.addEventListener('change', () => {
      imagePreview.innerHTML = '';
      const files = Array.from(imageInput.files).slice(0,3);
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          const img = document.createElement('img');
          img.src = e.target.result;
          imagePreview.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  // =======================
  // Signup Logic (dedicated page)
  // =======================
  const signupForm = document.getElementById('signupForm');
  if(signupForm){
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = signupForm.name.value.trim();
      const email = signupForm.email.value.trim();
      const phone = signupForm.phone.value.trim();
      const password = signupForm.password.value;
      const confirmPassword = signupForm.confirmPassword.value;

      if(password !== confirmPassword){
        alert('Passwords do not match!');
        return;
      }

      if(lf_users.some(u => u.email === email)){
        alert('Email already registered!');
        return;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password
      };
      lf_users.push(newUser);
      localStorage.setItem('lf_users', JSON.stringify(lf_users));

      lf_currentUser = newUser.id;
      localStorage.setItem('lf_currentUser', JSON.stringify(lf_currentUser));

      alert(`Welcome, ${name}!`);
      window.location.href = '../accounts/login.html';
    });
  }

  // =======================
  // Login Logic (dedicated page)
  // =======================
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = loginForm.email.value.trim();
      const password = loginForm.password.value;

      const user = lf_users.find(u => u.email === email && u.password === password);
      if(!user){
        alert('Invalid email or password!');
        return;
      }

      lf_currentUser = user.id;
      localStorage.setItem('lf_currentUser', JSON.stringify(lf_currentUser));

      alert(`Welcome back, ${user.name}!`);
      window.location.href = '../dashboard.html';
    });

    // Forget Password placeholder
    const forgetPasswordLink = document.getElementById('forgetPasswordLink');
    if(forgetPasswordLink){
      forgetPasswordLink.addEventListener('click', e => {
        e.preventDefault();
        alert('Password recovery feature আসবে পরবর্তী step এ।');
      });
    }
  }

  // =======================
  // Dummy post form action (Step 3)
  // =======================
  postForm?.addEventListener('submit', e => {
    e.preventDefault();
    alert('Post create আসবে Step 3 এ।');
    postModal?.hide();
  });

  // =======================
  // Filter clear
  // =======================
  document.getElementById('btnClearFilter')?.addEventListener('click', () => {
    document.getElementById('filterCategory').value = '';
    document.getElementById('filterColor').value = '';
    document.getElementById('filterLocation').value = '';
  });

  // =======================
  // Counters animation
  // =======================
  document.querySelectorAll('.counter').forEach(counter => {
    let target = +counter.getAttribute('data-target');
    let count = 0;
    let step = Math.ceil(target / 100);
    const update = () => {
      if(count < target){
        count += step;
        counter.textContent = count;
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });

  // =======================
  // Fade-in animation
  // =======================
  const faders = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('show');
    });
  });
  faders.forEach(fader => observer.observe(fader));
});








document.addEventListener('DOMContentLoaded', () => {
  console.log("Lost & Found app loaded");

  // check login before allowing to post
  function checkLogin() {
    const user = localStorage.getItem("loggedInUser");
    if (!user) {
      alert("You must log in first!");
      window.location.href = "login.html";
      return false;
    }
    return true;
  }

  // Lost form
  const lostForm = document.getElementById("lostForm");
  if (lostForm) {
    if (!checkLogin()) return;
    lostForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const lostData = {
        type: "Lost",
        item: document.getElementById("lostItemName").value,
        desc: document.getElementById("lostDescription").value,
        location: document.getElementById("lostLocation").value,
        date: document.getElementById("lostDate").value,
        contact: document.getElementById("lostContact").value,
        user: localStorage.getItem("loggedInUser")
      };

      let posts = JSON.parse(localStorage.getItem("posts")) || [];
      posts.push(lostData);
      localStorage.setItem("posts", JSON.stringify(posts));

      alert("Lost item posted successfully!");
      window.location.href = "all_posts.html";
    });
  }

  // Found form
  const foundForm = document.getElementById("foundForm");
  if (foundForm) {
    if (!checkLogin()) return;
    foundForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const foundData = {
        type: "Found",
        item: document.getElementById("foundItemName").value,
        desc: document.getElementById("foundDescription").value,
        location: document.getElementById("foundLocation").value,
        date: document.getElementById("foundDate").value,
        contact: document.getElementById("foundContact").value,
        user: localStorage.getItem("loggedInUser")
      };

      let posts = JSON.parse(localStorage.getItem("posts")) || [];
      posts.push(foundData);
      localStorage.setItem("posts", JSON.stringify(posts));

      alert("Found item posted successfully!");
      window.location.href = "all_posts.html";
    });
  }
});



