document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('post-job-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get elements
        const titleEl = document.getElementById('title');
        const companyEl = document.getElementById('company');
        const locationEl = document.getElementById('location');
        const typeEl = document.getElementById('type');
        const descriptionEl = document.getElementById('description');

        // Reset errors
        [titleEl, companyEl, locationEl, typeEl, descriptionEl].forEach(el => {
            el.parentElement.classList.remove('error');
        });

        let isValid = true;

        // Validation Logic
        if (!titleEl.value.trim()) {
            titleEl.parentElement.classList.add('error');
            isValid = false;
        }

        if (!companyEl.value.trim()) {
            companyEl.parentElement.classList.add('error');
            isValid = false;
        }

        if (!locationEl.value.trim()) {
            locationEl.parentElement.classList.add('error');
            isValid = false;
        }

        if (!typeEl.value) {
            typeEl.parentElement.classList.add('error');
            isValid = false;
        }

        if (descriptionEl.value.trim().length < 20) {
            descriptionEl.parentElement.classList.add('error');
            isValid = false;
        }

        if (isValid) {
            // Get existing jobs
            const jobs = JSON.parse(localStorage.getItem('jobs')) || [];

            const newJob = {
                id: Date.now(), // Simple unique ID
                title: titleEl.value.trim(),
                company: companyEl.value.trim(),
                location: locationEl.value.trim(),
                type: typeEl.value,
                description: descriptionEl.value.trim()
            };

            // Save
            jobs.unshift(newJob); // Add to beginning
            localStorage.setItem('jobs', JSON.stringify(jobs));

            // Feedback and Redirect
            alert('Job posted successfully!');
            form.reset();
            window.location.href = 'jobs.html';
        }
    });
});
