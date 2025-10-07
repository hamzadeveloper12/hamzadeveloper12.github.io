// Select all elements to be animated
const itemsToAnimate = document.querySelectorAll('.animate-item');

// Set up the Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // If the element is in the viewport
        if (entry.isIntersecting) {
            // Add the 'is-visible' class to trigger the animation
            entry.target.classList.add('is-visible');
            // Stop observing the element so the animation only happens once
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1 // Trigger when at least 10% of the item is visible
});

// Tell the observer to watch each of the selected elements
itemsToAnimate.forEach(item => {
    observer.observe(item);
});
AOS.init({
            once: true, // Animation happens only once
            mirror: false, // Animation doesn't reverse on scroll up
            anchorPlacement: 'top-bottom', // Defines which position of the element regarding to window should trigger the animation
        });

        AOS.init({
    duration: 1000, // animation duration in ms
    once: true      // animation runs only once
  });