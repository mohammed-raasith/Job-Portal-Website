document.addEventListener('DOMContentLoaded', () => {
    const jobsContainer = document.getElementById('jobs-container');
    const jobCount = document.getElementById('job-count');
    const filterLocation = document.getElementById('filter-location');
    const filterType = document.getElementById('filter-type');
    const applyFiltersBtn = document.getElementById('apply-filters');

    // Get jobs from localStorage
    let jobs = JSON.parse(localStorage.getItem('jobs')) || [];

    // Render Jobs Function
    function renderJobs(jobsToRender) {
        jobsContainer.innerHTML = '';

        if (jobsToRender.length === 0) {
            jobsContainer.innerHTML = '<p>No jobs found matching your criteria.</p>';
            jobCount.textContent = '0 jobs found';
            return;
        }

        jobCount.textContent = `${jobsToRender.length} job(s) found`;

        jobsToRender.forEach(job => {
            const card = document.createElement('div');
            card.className = 'job-card';
            card.innerHTML = `
                <div class="job-header">
                    <div>
                        <h3 class="job-title">${job.title}</h3>
                        <span class="company-name">${job.company}</span>
                    </div>
                </div>
                <div class="job-tags">
                    <span class="tag">${job.type}</span>
                </div>
                <div class="job-location">
                    <span>📍</span> ${job.location}
                </div>
                <p style="margin-bottom: 1rem; color: #64748b; font-size: 0.9rem;">
                    ${job.description.substring(0, 100)}...
                </p>
                <div class="job-footer">
                    <button class="btn btn-primary btn-apply" onclick="alert('Applied to ${job.title} at ${job.company}!')">Apply Now</button>
                </div>
            `;
            jobsContainer.appendChild(card);
        });
    }

    // Filter Function
    function filterJobs() {
        const locationQuery = filterLocation.value.toLowerCase();
        const typeQuery = filterType.value;

        const filtered = jobs.filter(job => {
            const matchLocation = job.location.toLowerCase().includes(locationQuery);
            const matchType = typeQuery === '' || job.type === typeQuery;
            return matchLocation && matchType;
        });

        renderJobs(filtered);
    }

    // Event Listeners
    applyFiltersBtn.addEventListener('click', filterJobs);

    // Optional: Real-time filtering
    filterLocation.addEventListener('input', filterJobs);
    filterType.addEventListener('change', filterJobs);

    // Initial Render
    renderJobs(jobs);
});
