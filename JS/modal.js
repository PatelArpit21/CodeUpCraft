// // JavaScript to handle form submission and animations
// document.addEventListener("DOMContentLoaded", () => {
//     const contactForm = document.getElementById('contactForm');
    
//     // Handle form submission
//     contactForm.addEventListener('submit', function(event) {
//         event.preventDefault();

//         // Collect form data
//         const name = document.getElementById('name').value;
//         const company = document.getElementById('company').value;
//         const email = document.getElementById('email').value;
//         const phone = document.getElementById('phone').value;

//         // Display a simple alert for now (you can modify this later to send data to a server)
//         alert(Thank you, ${name}! Your information has been received.);
        
//         // Optionally, clear the form
//         contactForm.reset();
//     });

//     // Add animation to the hero section's background text after page load
//     const animatedText = document.getElementById('animatedText');
//     setTimeout(() => {
//         animatedText.classList.add('animate__fadeIn');
//     }, 500);
// });