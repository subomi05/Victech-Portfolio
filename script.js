/* ----------------- MOBILE NAV + SCROLL NAV ----------------- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// close mobile nav on link click (for smooth UX)
Array.from(navLinks.querySelectorAll('a')).forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ----------------- TYPING EFFECT (with blinking cursor) ----------------- */
const typedEl = document.getElementById('typed');
const roles = ["Full-stack Developer", "Graphic Designer", "UI/UX Designer", "Creative Web Builder", "React Specialist"];
let rIndex = 0, cIndex = 0, deleting = false;

function typeLoop(){
  const current = roles[rIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, cIndex + 1);
    cIndex++;
    if (cIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, cIndex - 1);
    cIndex--;
    if (cIndex === 0) {
      deleting = false;
      rIndex = (rIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 60 : 120);
}
typeLoop();

/* ----------------- SMOOTH SCROLL (for anchor links) ----------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  });
});

/* ----------------- PROJECT FILTERS ----------------- */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectsGrid = document.getElementById('projectsGrid');
const projectItems = Array.from(document.querySelectorAll('.project-item'));

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectItems.forEach(item=>{
      const cat = item.dataset.category;
      if (filter === 'all' || filter === cat) {
        item.style.display = 'flex';
        setTimeout(()=> item.style.opacity = '1', 10);
      } else {
        item.style.opacity = '0';
        setTimeout(()=> item.style.display = 'none', 250);
      }
    });
  });
});

/* ----------------- TESTIMONIAL SLIDER ----------------- */
const testiItems = Array.from(document.querySelectorAll('.testi-item'));
const prevTesti = document.getElementById('prevTesti');
const nextTesti = document.getElementById('nextTesti');
let testiIndex = 0;

function showTesti(index) {
  testiItems.forEach((t, i)=> t.classList.toggle('active', i===index));
}
if (testiItems.length) showTesti(0);

prevTesti && prevTesti.addEventListener('click', ()=> {
  testiIndex = (testiIndex - 1 + testiItems.length) % testiItems.length;
  showTesti(testiIndex);
});
nextTesti && nextTesti.addEventListener('click', ()=> {
  testiIndex = (testiIndex + 1) % testiItems.length;
  showTesti(testiIndex);
});

/* optional auto-advance */
setInterval(()=> {
  testiIndex = (testiIndex + 1) % testiItems.length;
  showTesti(testiIndex);
}, 7000);

/* ----------------- CONTACT FORM (front-end only) ----------------- */

const form = document.getElementById('contactForm');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "22a88f62-eac9-4a77-913f-ea8ea16564de");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

/* ----------------- FOOTER YEAR ----------------- */
document.getElementById('year').textContent = new Date().getFullYear();
