const menuBtn = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Inquiry Form Submission
const inquiryForm = document.getElementById('inquiryForm');
const formMessage = document.getElementById('formMessage');
const submitBtn = inquiryForm ? inquiryForm.querySelector('button[type="submit"]') : null;

if (inquiryForm) {
  inquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // UI Feedback: Disable button and show loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Sending...';
    }

    const formData = new FormData(inquiryForm);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        formMessage.style.display = 'block';
        formMessage.style.color = 'green';
        formMessage.innerText = 'Thank you! Your inquiry has been sent successfully.';
        inquiryForm.reset();
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 5000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        alert('Server error: ' + (errorData.error || 'Something went wrong. Please check if the backend is running.'));
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Could not connect to the backend server. Please make sure the backend is running on port 3001 (run "npm start" in the backend folder).');
    } finally {
      // Restore button state
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = 'Submit Inquiry';
      }
    }
  });
}
