document.addEventListener('DOMContentLoaded', function() {
    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial-slide');
    let currentTestimonial = 0;
    
    if (testimonials.length > 0) {
        testimonials[0].classList.add('active');
        
        setInterval(() => {
            testimonials[currentTestimonial].classList.remove('active');
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            testimonials[currentTestimonial].classList.add('active');
        }, 5000);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});