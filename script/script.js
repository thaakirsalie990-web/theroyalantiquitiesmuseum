document.addEventListener("DOMContentLoaded", () => {
    
    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById("mobile-toggle");
    const header = document.querySelector(".header");

    if (mobileToggle) {
        mobileToggle.addEventListener("click", () => {
            header.classList.toggle("nav-active");
            
            // Icon swap (Bars <-> X)
            const icon = mobileToggle.querySelector("i");
            if (header.classList.contains("nav-active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            header.classList.remove("nav-active");
            const icon = mobileToggle.querySelector("i");
            if(icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for sticky header
                const headerOffset = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Sticky Header Styling on Scroll ---
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
        } else {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
        }
    });

    // --- 360 View Controls Simulation ---
    // (Visual feedback only, as no real 3D engine is connected)
    const zoomInBtn = document.querySelector('button[aria-label="Zoom In"]');
    const viewImage = document.querySelector('.view360__viewport img');
    let currentScale = 1;

    if (zoomInBtn && viewImage) {
        zoomInBtn.addEventListener('click', () => {
            currentScale += 0.1;
            viewImage.style.transform = `scale(${currentScale})`;
            viewImage.style.transition = "transform 0.3s ease";
        });
        
        const zoomOutBtn = document.querySelector('button[aria-label="Zoom Out"]');
        zoomOutBtn.addEventListener('click', () => {
            if (currentScale > 1) {
                currentScale -= 0.1;
                viewImage.style.transform = `scale(${currentScale})`;
            }
        });
    }
});