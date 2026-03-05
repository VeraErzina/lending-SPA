document.addEventListener('DOMContentLoaded', function() {
  
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.navigation'); 
    const overlay = document.querySelector('.menu-overlay');
    const modal = document.getElementById('main-modal');
    const openButtons = document.querySelectorAll('[data-modal="main-modal"]');
    const closeButtons = document.querySelectorAll('.modal__close');
  
  
    function toggleMenu() {
        if (burger) burger.classList.toggle('active');
        if (nav) nav.classList.toggle('active');
        if (overlay) overlay.classList.toggle('active');
    
        if (nav && nav.classList.contains('active')) {
            document.body.classList.add('menu-open');
            document.body.style.overflow = 'hidden';
        } else {
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';  
        }
    }
  

    if (burger) {
        burger.addEventListener('click', toggleMenu);
    }
  
    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }
  

    function openModal() {
        if (!modal) return;
    
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    
        if (nav && nav.classList.contains('active')) {
            toggleMenu();
        }
        document.body.style.overflow = 'hidden';
    } 
  

    function closeModal() {
        if (!modal) return;
    
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    
        if (!nav || !nav.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    }
  

    if (openButtons.length > 0) {
        openButtons.forEach(button => {
            button.addEventListener('click', openModal);
        });
    }
  

    if (closeButtons.length > 0) {
        closeButtons.forEach(button => {
            button.addEventListener('click', closeModal);
        });
    }
    

    const modalContainer = modal.querySelector('.modal__container');
    if (modalContainer) {
      modalContainer.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && modal.classList.contains('active')) {
                closeModal();
            }
      
            else if (nav && nav.classList.contains('active')) {
                toggleMenu();
            }
        }
    })
});