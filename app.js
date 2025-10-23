// Basic interactions for the Aroosh Boutique demo
document.addEventListener('DOMContentLoaded', function(){
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const shopNow = document.getElementById('shopNowBtn');
  const mobileShop = document.getElementById('mobileShop');
  const contactForm = document.getElementById('contactForm');
  const searchInput = document.getElementById('searchInput');

  // Toggle mobile menu
  let mobileOpen = false;
  function toggleMobile(open){
    mobileOpen = (typeof open === 'boolean') ? open : !mobileOpen;
    mobileMenu.style.display = mobileOpen ? 'block' : 'none';
    mobileMenu.setAttribute('aria-hidden', (!mobileOpen).toString());
  }
  hamburger?.addEventListener('click', () => toggleMobile());

  // Shop now button scroll
  shopNow?.addEventListener('click', () => {
    document.getElementById('collection').scrollIntoView({behavior:'smooth'});
  });
  mobileShop?.addEventListener('click', (e) => {
    e.preventDefault();
    toggleMobile(false);
    document.getElementById('collection').scrollIntoView({behavior:'smooth'});
  });

  // contact form demo submit
  contactForm?.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    if(!name || !email){ alert('Please fill name and email'); return; }
    alert('Thanks ' + name + '! Your message has been received (demo).');
    contactForm.reset();
  });

  // simple search demo: Enter to alert
  searchInput?.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){
      const q = this.value.trim();
      if(!q){ alert('Type something to search'); return; }
      alert('Searching for: ' + q + ' (demo)');
    }
  });
});
