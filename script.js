document.addEventListener('DOMContentLoaded', () => {
    // Check if cvData is available (loaded from data.js)
    if (typeof cvData !== 'undefined') {
        renderCV(cvData);
        initManageBar(cvData);
    } else {
        console.error('cvData is not defined. Make sure data.js is loaded correctly.');
        document.body.innerHTML = '<h1 style="text-align:center; margin-top: 50px; color: red;">Error: data.js not loaded.</h1>';
    }
});

function renderCV(data) {
    // Support role presets (?role=rails|devops|devsecops|architect) and URL overrides (?title=...&email=...&phone=...)
    const urlParams = new URLSearchParams(window.location.search);
    const roleKey = urlParams.get('role');
    const preset = (typeof cvPresets !== 'undefined' && roleKey && cvPresets[roleKey]) ? cvPresets[roleKey] : null;

    const activeTitle = urlParams.get('title') || (preset && preset.title) || data.profile.title;
    const activeSummary = (preset && preset.summary) || data.summary;
    const emailValue = urlParams.get('email') || data.profile.email;
    const phoneValue = urlParams.get('phone') || data.profile.phone;

    // Profile
    document.title = `${data.profile.name} - ${activeTitle}`;
    document.getElementById('profile-name').textContent = data.profile.name;
    document.getElementById('profile-title').textContent = activeTitle;
    document.getElementById('profile-dob').textContent = data.profile.dob;
    document.getElementById('profile-location').textContent = data.profile.location;
    document.getElementById('profile-linkedin').textContent = data.profile.linkedin;
    document.getElementById('profile-linkedin').href = data.profile.linkedin_url;

    // Email
    const emailContainer = document.getElementById('email-container');
    const emailEl = document.getElementById('profile-email');
    if (emailContainer && emailEl) {
        if (emailValue && emailValue.trim() !== "") {
            emailEl.textContent = emailValue;
            emailEl.href = `mailto:${emailValue}`;
            emailContainer.style.display = 'block';
        } else {
            emailContainer.style.display = 'none';
        }
    }

    // Phone
    const phoneContainer = document.getElementById('phone-container');
    const phoneEl = document.getElementById('profile-phone');
    if (phoneContainer && phoneEl) {
        if (phoneValue && phoneValue.trim() !== "") {
            phoneEl.textContent = phoneValue;
            phoneContainer.style.display = 'block';
        } else {
            phoneContainer.style.display = 'none';
        }
    }

    // Status Badge
    const statusEl = document.getElementById('profile-status');
    if (statusEl) {
        if (data.profile.status) {
            statusEl.textContent = data.profile.status;
            statusEl.style.display = 'inline-block';
        } else {
            statusEl.style.display = 'none';
        }
    }

    // Summary
    document.getElementById('summary-content').innerHTML = activeSummary;

    // Skills
    const skillsGrid = document.getElementById('skills-grid');
    if (skillsGrid) {
        skillsGrid.innerHTML = '';
        data.skills.forEach(skill => {
            const div = document.createElement('div');
            div.className = 'skill-category';
            div.innerHTML = `<span class="skill-name">${skill.category}</span><span class="skill-desc">${skill.items}</span>`;
            skillsGrid.appendChild(div);
        });
    }

    // Experience
    const experienceSection = document.getElementById('experience-section');
    if (experienceSection) {
        experienceSection.innerHTML = '';
        data.experience.forEach(job => {
            const jobDiv = document.createElement('div');
            jobDiv.className = 'job';

            let detailsHtml = '<ul>';
            job.details.forEach(item => {
                detailsHtml += `<li>${item}</li>`;
            });
            detailsHtml += '</ul>';

            jobDiv.innerHTML = `
                <div class="job-header">
                    <span class="job-title">${job.title}</span>
                    <span class="date">${job.date}</span>
                </div>
                <div class="company">${job.company}</div>
                ${detailsHtml}
            `;
            experienceSection.appendChild(jobDiv);
        });
    }

    // Projects
    const projectsSection = document.getElementById('projects-section');
    if (projectsSection) {
        projectsSection.innerHTML = '';
        data.projects.forEach(project => {
            const div = document.createElement('div');
            div.className = 'project-item';

            let detailsHtml = '<ul>';
            if (project.details && Array.isArray(project.details)) {
                project.details.forEach(item => {
                    detailsHtml += `<li>${item}</li>`;
                });
            } else if (project.description) {
                detailsHtml += `<li>${project.description}</li>`;
            }
            detailsHtml += '</ul>';

            const techHtml = project.tech ? `<div class="project-tech"><strong>Stack:</strong> ${project.tech}</div>` : '';

            div.innerHTML = `
                <div class="project-title">${project.title}</div>
                ${techHtml}
                ${detailsHtml}
            `;
            projectsSection.appendChild(div);
        });
    }

    // Certifications
    const certGrid = document.getElementById('cert-grid');
    if (certGrid) {
        certGrid.innerHTML = '';
        data.certifications.forEach(cert => {
            const div = document.createElement('div');
            div.className = 'cert-item';
            div.innerHTML = `• <strong>${cert}</strong>`;
            certGrid.appendChild(div);
        });
    }

    // Education
    const eduSection = document.getElementById('education-section');
    if (eduSection) {
        eduSection.innerHTML = `
            <div class="job-header">
                <span class="job-title">${data.education.degree}</span>
                <span class="date">${data.education.year}</span>
            </div>
            <div class="company">${data.education.school}</div>
        `;
    }
}

function initManageBar(data) {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('manage') !== '1') return;

    const bar = document.createElement('form');
    bar.className = 'manage-bar';

    const roleSelect = document.createElement('select');
    roleSelect.name = 'role';
    const roles = [
        { value: '', label: 'Default (Rails & DevOps)' },
        { value: 'rails', label: 'Ruby on Rails Engineer' },
        { value: 'devops', label: 'Software & DevOps Engineer' },
        { value: 'devsecops', label: 'DevSecOps Engineer' },
        { value: 'architect', label: 'Cloud Solutions Architect' }
    ];
    const currentRole = urlParams.get('role') || '';
    roles.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.value;
        opt.textContent = r.label;
        if (r.value === currentRole) opt.selected = true;
        roleSelect.appendChild(opt);
    });

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.name = 'title';
    titleInput.placeholder = 'Custom title override (optional)';
    titleInput.value = urlParams.get('title') || '';

    const emailInput = document.createElement('input');
    emailInput.type = 'email';
    emailInput.name = 'email';
    emailInput.placeholder = 'Email (for PDF)';
    emailInput.value = urlParams.get('email') || '';

    const phoneInput = document.createElement('input');
    phoneInput.type = 'text';
    phoneInput.name = 'phone';
    phoneInput.placeholder = 'Phone (for PDF)';
    phoneInput.value = urlParams.get('phone') || '';

    const applyBtn = document.createElement('button');
    applyBtn.type = 'submit';
    applyBtn.textContent = 'Apply';

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'print-action';
    printBtn.textContent = 'Print / Save PDF';
    printBtn.addEventListener('click', () => window.print());

    bar.append(roleSelect, titleInput, emailInput, phoneInput, applyBtn, printBtn);

    bar.addEventListener('submit', (e) => {
        e.preventDefault();
        const nextParams = new URLSearchParams();
        nextParams.set('manage', '1');
        if (roleSelect.value) nextParams.set('role', roleSelect.value);
        if (titleInput.value.trim()) nextParams.set('title', titleInput.value.trim());
        if (emailInput.value.trim()) nextParams.set('email', emailInput.value.trim());
        if (phoneInput.value.trim()) nextParams.set('phone', phoneInput.value.trim());
        const newUrl = `${window.location.pathname}?${nextParams.toString()}`;
        window.history.replaceState({}, '', newUrl);
        renderCV(data);
    });

    roleSelect.addEventListener('change', () => {
        bar.requestSubmit();
    });

    document.body.insertBefore(bar, document.body.firstChild);
}
