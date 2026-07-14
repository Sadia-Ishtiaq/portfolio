document.addEventListener('DOMContentLoaded', () => {
    // Navigation link active state on scroll
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });



    // Lightbox for Certificates
    const certCards = document.querySelectorAll('.cert-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxPlaceholder = document.getElementById('lightbox-placeholder');
    const lightboxPlaceholderTitle = document.getElementById('lightbox-placeholder-title');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxClose = document.getElementById('lightbox-close');

    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title');
            const imgPath = card.getAttribute('data-img');
            
            lightboxTitle.textContent = title;
            lightbox.classList.add('active');

            // Let's check if the image path actually works or if it's empty / a template path.
            // If it's a default or non-existent image, we can show a gorgeous fallback instruction box!
            const tempImg = new Image();
            tempImg.src = imgPath;
            
            tempImg.onload = () => {
                // Image successfully loaded
                lightboxImage.src = imgPath;
                lightboxImage.style.display = 'block';
                lightboxPlaceholder.style.display = 'none';
            };
            
            tempImg.onerror = () => {
                // Image failed to load or is a placeholder
                lightboxImage.style.display = 'none';
                lightboxPlaceholder.style.display = 'flex';
                lightboxPlaceholderTitle.textContent = title;
            };
        });
    });

    // Close Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightboxImage.src = '';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
