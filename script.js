// Initial Dummy Job Listings
let jobs = [
    {
        id: 1,
        title: "Frontend Web Developer",
        company: "TechCorp Solutions",
        location: "Remote",
        description: "Looking for an HTML, CSS, and JS developer to build user interface components."
    },
    {
        id: 2,
        title: "Software Developer Intern",
        company: "Innovate Labs",
        location: "Delhi / Noida",
        description: "Great opportunity for computer science students to work on real-world projects."
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "Hybrid",
        description: "Design clean and intuitive digital web application interfaces."
    }
];

// Display Jobs on Page Load
document.addEventListener('DOMContentLoaded', () => {
    renderJobs(jobs);
});

// Render Jobs Function
function renderJobs(jobList) {
    const container = document.getElementById('jobList');
    container.innerHTML = '';

    if (jobList.length === 0) {
        container.innerHTML = '<p>No jobs found matching your search.</p>';
        return;
    }

    jobList.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p class="company">${job.company}</p>
            <p class="location">📍 ${job.location}</p>
            <p>${job.description}</p>
            <button class="btn" style="margin-top: 1rem;" onclick="openModal('${job.title}')">Apply Now</button>
        `;
        container.appendChild(card);
    });
}

// Search Function
function searchJobs() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = jobs.filter(job => 
        job.title.toLowerCase().includes(query) || 
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query)
    );
    renderJobs(filtered);
}

// Employer: Post New Job
function handlePostJob(event) {
    event.preventDefault();
    const newJob = {
        id: jobs.length + 1,
        company: document.getElementById('company').value,
        title: document.getElementById('title').value,
        location: document.getElementById('location').value,
        description: document.getElementById('description').value
    };

    jobs.unshift(newJob);
    renderJobs(jobs);
    document.getElementById('jobForm').reset();
    alert('Job posted successfully!');
}

// Modal Functions for Applying
function openModal(jobTitle) {
    document.getElementById('modalJobTitle').innerText = `Apply for: ${jobTitle}`;
    document.getElementById('applyModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('applyModal').style.display = 'none';
}

function handleApply(event) {
    event.preventDefault();
    alert('Application submitted successfully! The employer will review your resume.');
    closeModal();
    document.getElementById('applyForm').reset();
}