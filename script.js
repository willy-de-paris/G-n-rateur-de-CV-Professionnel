// Gestion des onglets
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Désactiver tous les onglets
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Activer l'onglet cliqué
            button.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
    
    // Gestion des sections dynamiques
    setupDynamicSections();
    
    // Gestion du formulaire
    document.getElementById('generateCV').addEventListener('click', generateCV);
    document.getElementById('downloadPDF').addEventListener('click', downloadPDF);
    document.getElementById('saveData').addEventListener('click', saveData);
    document.getElementById('loadData').addEventListener('click', loadData);
    document.getElementById('templateSelect').addEventListener('change', generateCV);
    
    // Auto-génération lors de la saisie
    const formInputs = document.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
    });
});

// Configuration des sections dynamiques
function setupDynamicSections() {
    // Expérience
    document.getElementById('addExperience').addEventListener('click', () => {
        addExperienceItem();
    });
    
    // Formation
    document.getElementById('addEducation').addEventListener('click', () => {
        addEducationItem();
    });
    
    // Compétences techniques
    document.getElementById('addTechnicalSkill').addEventListener('click', () => {
        addSkillItem('technicalSkills', 'technicalSkill[]');
    });
    
    // Langues
    document.getElementById('addLanguage').addEventListener('click', () => {
        addSkillItem('languages', 'language[]');
    });
    
    // Projets
    document.getElementById('addProject').addEventListener('click', () => {
        addProjectItem();
    });
    
    // Gestion des boutons de suppression
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-btn')) {
            e.target.parentElement.remove();
            generateCV();
        }
        if (e.target.classList.contains('remove-skill-btn')) {
            e.target.parentElement.remove();
            generateCV();
        }
    });
}

// Ajouter un élément d'expérience
function addExperienceItem() {
    const experienceList = document.getElementById('experienceList');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Poste</label>
            <input type="text" name="expTitle[]" placeholder="Ex: Développeur Frontend">
        </div>
        <div class="form-group">
            <label>Entreprise</label>
            <input type="text" name="expCompany[]" placeholder="Ex: Tech Company">
        </div>
        <div class="form-group">
            <label>Période</label>
            <input type="text" name="expPeriod[]" placeholder="Ex: Janvier 2020 - Présent">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea name="expDescription[]" rows="3" placeholder="Décrivez vos responsabilités et réalisations..."></textarea>
        </div>
        <button type="button" class="remove-btn"><i class="bi bi-trash"></i> Supprimer</button>
    `;
    experienceList.appendChild(newItem);
    
    // Ajouter les écouteurs d'événements
    newItem.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
    });
}

// Ajouter un élément de formation
function addEducationItem() {
    const educationList = document.getElementById('educationList');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Diplôme</label>
            <input type="text" name="eduDegree[]" placeholder="Ex: Master en Informatique">
        </div>
        <div class="form-group">
            <label>Établissement</label>
            <input type="text" name="eduSchool[]" placeholder="Ex: Université de Paris">
        </div>
        <div class="form-group">
            <label>Période</label>
            <input type="text" name="eduPeriod[]" placeholder="Ex: 2018 - 2020">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea name="eduDescription[]" rows="2" placeholder="Mentions, spécialisations..."></textarea>
        </div>
        <button type="button" class="remove-btn"><i class="bi bi-trash"></i> Supprimer</button>
    `;
    educationList.appendChild(newItem);
    
    // Ajouter les écouteurs d'événements
    newItem.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
    });
}

// Ajouter un élément de compétence
function addSkillItem(containerId, inputName) {
    const container = document.getElementById(containerId);
    const newItem = document.createElement('div');
    newItem.className = 'skill-item';
    newItem.innerHTML = `
        <input type="text" name="${inputName}" placeholder="Ex: JavaScript, React, Node.js">
        <button type="button" class="remove-skill-btn"><i class="bi bi-x"></i></button>
    `;
    container.appendChild(newItem);
    
    // Ajouter les écouteurs d'événements
    newItem.querySelector('input').addEventListener('input', debounce(generateCV, 500));
}

// Ajouter un élément de projet
function addProjectItem() {
    const projectsList = document.getElementById('projectsList');
    const newItem = document.createElement('div');
    newItem.className = 'project-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Nom du projet</label>
            <input type="text" name="projectName[]" placeholder="Ex: Application de gestion">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea name="projectDescription[]" rows="3" placeholder="Décrivez le projet et votre rôle..."></textarea>
        </div>
        <div class="form-group">
            <label>Technologies utilisées</label>
            <input type="text" name="projectTech[]" placeholder="Ex: React, Node.js, MongoDB">
        </div>
        <div class="form-group">
            <label>Lien (optionnel)</label>
            <input type="url" name="projectLink[]" placeholder="https://github.com/...">
        </div>
        <button type="button" class="remove-btn"><i class="bi bi-trash"></i> Supprimer</button>
    `;
    projectsList.appendChild(newItem);
    
    // Ajouter les écouteurs d'événements
    newItem.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
    });
}

// Récupérer les données du formulaire
function getFormData() {
    const formData = new FormData(document.getElementById('cvForm'));
    const data = {};
    
    // Informations personnelles
    data.fullName = formData.get('fullName') || '';
    data.title = formData.get('title') || '';
    data.email = formData.get('email') || '';
    data.phone = formData.get('phone') || '';
    data.address = formData.get('address') || '';
    data.linkedin = formData.get('linkedin') || '';
    data.github = formData.get('github') || '';
    data.summary = formData.get('summary') || '';
    
    // Expérience
    data.experience = [];
    const expTitles = formData.getAll('expTitle[]');
    const expCompanies = formData.getAll('expCompany[]');
    const expPeriods = formData.getAll('expPeriod[]');
    const expDescriptions = formData.getAll('expDescription[]');
    
    for (let i = 0; i < expTitles.length; i++) {
        if (expTitles[i] || expCompanies[i]) {
            data.experience.push({
                title: expTitles[i] || '',
                company: expCompanies[i] || '',
                period: expPeriods[i] || '',
                description: expDescriptions[i] || ''
            });
        }
    }
    
    // Formation
    data.education = [];
    const eduDegrees = formData.getAll('eduDegree[]');
    const eduSchools = formData.getAll('eduSchool[]');
    const eduPeriods = formData.getAll('eduPeriod[]');
    const eduDescriptions = formData.getAll('eduDescription[]');
    
    for (let i = 0; i < eduDegrees.length; i++) {
        if (eduDegrees[i] || eduSchools[i]) {
            data.education.push({
                degree: eduDegrees[i] || '',
                school: eduSchools[i] || '',
                period: eduPeriods[i] || '',
                description: eduDescriptions[i] || ''
            });
        }
    }
    
    // Compétences
    data.technicalSkills = formData.getAll('technicalSkill[]').filter(skill => skill.trim());
    data.languages = formData.getAll('language[]').filter(lang => lang.trim());
    
    // Projets
    data.projects = [];
    const projectNames = formData.getAll('projectName[]');
    const projectDescriptions = formData.getAll('projectDescription[]');
    const projectTechs = formData.getAll('projectTech[]');
    const projectLinks = formData.getAll('projectLink[]');
    
    for (let i = 0; i < projectNames.length; i++) {
        if (projectNames[i]) {
            data.projects.push({
                name: projectNames[i] || '',
                description: projectDescriptions[i] || '',
                technologies: projectTechs[i] || '',
                link: projectLinks[i] || ''
            });
        }
    }
    
    return data;
}

// Générer le CV
function generateCV() {
    const data = getFormData();
    const template = document.getElementById('templateSelect').value;
    const preview = document.getElementById('cvPreview');
    
    let cvHTML = '';
    
    switch(template) {
        case 'modern':
            cvHTML = generateModernTemplate(data);
            break;
        case 'classic':
            cvHTML = generateClassicTemplate(data);
            break;
        case 'creative':
            cvHTML = generateCreativeTemplate(data);
            break;
        case 'minimal':
            cvHTML = generateMinimalTemplate(data);
            break;
        case 'executive':
            cvHTML = generateExecutiveTemplate(data);
            break;
        case 'developer':
            cvHTML = generateDeveloperTemplate(data);
            break;
        case 'designer':
            cvHTML = generateDesignerTemplate(data);
            break;
        case 'academic':
            cvHTML = generateAcademicTemplate(data);
            break;
        case 'startup':
            cvHTML = generateStartupTemplate(data);
            break;
        case 'dark':
            cvHTML = generateDarkTemplate(data);
            break;
        default:
            cvHTML = generateModernTemplate(data);
    }
    
    // Toujours générer le CV même avec des données vides pour l'aperçu
    if (!cvHTML.trim()) {
        cvHTML = generateModernTemplate({
            fullName: 'Votre Nom',
            title: 'Titre Professionnel',
            email: '',
            phone: '',
            address: '',
            linkedin: '',
            github: '',
            summary: '',
            experience: [],
            education: [],
            technicalSkills: [],
            languages: [],
            projects: []
        });
    }
    
    preview.innerHTML = cvHTML;
}

// Template moderne
function generateModernTemplate(data) {
    return `
        <div class="cv-modern">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Titre Professionnel'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Résumé</h2>
                <p>${data.summary}</p>
            </div>
            ` : `
            <div class="section">
                <h2 class="section-title">Résumé</h2>
                <p style="color: #666; font-style: italic;">Ajoutez votre résumé professionnel...</p>
            </div>
            `}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience professionnelle</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-header">
                            <div class="item-title">${exp.title}</div>
                            <div class="item-period">${exp.period}</div>
                        </div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : `
            <div class="section">
                <h2 class="section-title">Expérience professionnelle</h2>
                <p style="color: #666; font-style: italic;">Ajoutez vos expériences professionnelles...</p>
            </div>
            `}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-header">
                            <div class="item-title">${edu.degree}</div>
                            <div class="item-period">${edu.period}</div>
                        </div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                <p style="color: #666; font-style: italic;">Ajoutez votre formation...</p>
            </div>
            `}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences</h2>
                ${data.technicalSkills.length > 0 ? `
                    <h3>Compétences techniques</h3>
                    <div class="skills-list">
                        ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <h3>Langues</h3>
                    <div class="skills-list">
                        ${data.languages.map(lang => `<span class="skill-tag">${lang}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            ` : `
            <div class="section">
                <h2 class="section-title">Compétences</h2>
                <p style="color: #666; font-style: italic;">Ajoutez vos compétences techniques et langues...</p>
            </div>
            `}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-header">
                            <div class="item-title">${project.name}</div>
                            ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir le projet</a></div>` : ''}
                        </div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        <div class="item-tech"><strong>Technologies:</strong> ${project.technologies}</div>
                    </div>
                `).join('')}
            </div>
            ` : `
            <div class="section">
                <h2 class="section-title">Projets</h2>
                <p style="color: #666; font-style: italic;">Ajoutez vos projets personnels...</p>
            </div>
            `}
        </div>
    `;
}

// Template classique
function generateClassicTemplate(data) {
    return `
        <div class="cv-classic">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Titre Professionnel'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Résumé</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience professionnelle</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-header">
                            <div class="item-title">${exp.title}</div>
                            <div class="item-period">${exp.period}</div>
                        </div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-header">
                            <div class="item-title">${edu.degree}</div>
                            <div class="item-period">${edu.period}</div>
                        </div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences</h2>
                ${data.technicalSkills.length > 0 ? `
                    <h3>Compétences techniques</h3>
                    <ul class="skills-list">
                        ${data.technicalSkills.map(skill => `<li class="skill-item">${skill}</li>`).join('')}
                    </ul>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <h3>Langues</h3>
                    <ul class="skills-list">
                        ${data.languages.map(lang => `<li class="skill-item">${lang}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-header">
                            <div class="item-title">${project.name}</div>
                            ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir le projet</a></div>` : ''}
                        </div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        <div class="item-tech"><strong>Technologies:</strong> ${project.technologies}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Template créatif
function generateCreativeTemplate(data) {
    return `
        <div class="cv-creative">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Titre Professionnel'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Résumé</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience professionnelle</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences</h2>
                ${data.technicalSkills.length > 0 ? `
                    <h3>Compétences techniques</h3>
                    <div class="skills-list">
                        ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <h3>Langues</h3>
                    <div class="skills-list">
                        ${data.languages.map(lang => `<span class="skill-tag">${lang}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir le projet</a></div>` : ''}
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        <div class="item-tech"><strong>Technologies:</strong> ${project.technologies}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Obtenir les styles CSS spécifiques au template
function getTemplateCSS(template) {
    switch(template) {
        case 'modern':
            return `
            .cv-modern {
                font-family: 'Inter', sans-serif;
                line-height: 1.6;
                color: #333;
                padding: 40px;
                background: white;
            }
            
            .cv-modern .header {
                text-align: center;
                margin-bottom: 30px;
                padding-bottom: 20px;
                border-bottom: 3px solid #667eea;
            }
            
            .cv-modern .name {
                font-size: 2.5rem;
                font-weight: 700;
                color: #667eea;
                margin-bottom: 5px;
            }
            
            .cv-modern .title {
                font-size: 1.2rem;
                color: #666;
                margin-bottom: 15px;
            }
            
            .cv-modern .contact-info {
                display: flex;
                justify-content: center;
                gap: 20px;
                flex-wrap: wrap;
                font-size: 0.9rem;
            }
            
            .cv-modern .contact-info span {
                display: flex;
                align-items: center;
                gap: 5px;
            }
            
            .cv-modern .contact-info i {
                font-size: 14px;
                color: #667eea;
            }
            
            .cv-modern .section {
                margin-bottom: 30px;
            }
            
            .cv-modern .section-title {
                font-size: 1.3rem;
                font-weight: 600;
                color: #667eea;
                margin-bottom: 15px;
                padding-bottom: 5px;
                border-bottom: 2px solid #667eea;
            }
            
            .cv-modern .experience-item,
            .cv-modern .education-item,
            .cv-modern .project-item {
                margin-bottom: 20px;
            }
            
            .cv-modern .item-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 5px;
            }
            
            .cv-modern .item-title {
                font-weight: 600;
                font-size: 1.1rem;
            }
            
            .cv-modern .item-period {
                color: #666;
                font-style: italic;
            }
            
            .cv-modern .item-subtitle {
                color: #667eea;
                font-weight: 500;
                margin-bottom: 10px;
            }
            
            .cv-modern .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .cv-modern .skill-tag {
                background: #667eea;
                color: white;
                padding: 5px 15px;
                border-radius: 20px;
                font-size: 0.9rem;
            }`;
            
        case 'classic':
            return `
            .cv-classic {
                font-family: 'Inter', sans-serif;
                line-height: 1.6;
                color: #333;
                padding: 30px;
                background: white;
            }
            
            .cv-classic .header {
                margin-bottom: 25px;
            }
            
            .cv-classic .name {
                font-size: 2rem;
                font-weight: 700;
                margin-bottom: 5px;
            }
            
            .cv-classic .title {
                font-size: 1.1rem;
                color: #666;
                margin-bottom: 10px;
            }
            
            .cv-classic .contact-info {
                font-size: 0.9rem;
                color: #666;
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .cv-classic .contact-info span {
                display: flex;
                align-items: center;
                gap: 5px;
            }
            
            .cv-classic .contact-info i {
                font-size: 12px;
                color: #667eea;
            }
            
            .cv-classic .section {
                margin-bottom: 25px;
            }
            
            .cv-classic .section-title {
                font-size: 1.2rem;
                font-weight: 600;
                text-transform: uppercase;
                margin-bottom: 15px;
                border-bottom: 1px solid #333;
                padding-bottom: 5px;
            }
            
            .cv-classic .item-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 5px;
            }
            
            .cv-classic .item-title {
                font-weight: 600;
            }
            
            .cv-classic .item-period {
                font-style: italic;
                color: #666;
            }
            
            .cv-classic .item-subtitle {
                font-style: italic;
                color: #666;
                margin-bottom: 8px;
            }
            
            .cv-classic .skills-list {
                list-style-type: disc;
                margin-left: 20px;
            }
            
            .cv-classic .skill-item {
                margin-bottom: 5px;
            }`;
            
        case 'creative':
            return `
            .cv-creative {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 40px;
                border-radius: 10px;
            }
            
            .cv-creative .header {
                text-align: center;
                margin-bottom: 30px;
            }
            
            .cv-creative .name {
                font-size: 3rem;
                font-weight: 700;
                margin-bottom: 10px;
                text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
            }
            
            .cv-creative .title {
                font-size: 1.3rem;
                opacity: 0.9;
                margin-bottom: 15px;
            }
            
            .cv-creative .contact-info {
                display: flex;
                justify-content: center;
                gap: 20px;
                flex-wrap: wrap;
                font-size: 0.9rem;
                opacity: 0.9;
            }
            
            .cv-creative .contact-info span {
                display: flex;
                align-items: center;
                gap: 5px;
            }
            
            .cv-creative .contact-info i {
                font-size: 14px;
            }
            
            .cv-creative .section {
                margin-bottom: 30px;
            }
            
            .cv-creative .section-title {
                font-size: 1.4rem;
                font-weight: 600;
                margin-bottom: 15px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .cv-creative .experience-item,
            .cv-creative .education-item,
            .cv-creative .project-item {
                background: rgba(255, 255, 255, 0.1);
                padding: 15px;
                border-radius: 8px;
                margin-bottom: 15px;
                backdrop-filter: blur(10px);
            }
            
            .cv-creative .item-title {
                font-weight: 600;
                font-size: 1.1rem;
            }
            
            .cv-creative .item-period {
                opacity: 0.8;
                font-style: italic;
            }
            
            .cv-creative .item-subtitle {
                opacity: 0.9;
                margin-bottom: 10px;
            }
            
            .cv-creative .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            
            .cv-creative .skill-tag {
                background: rgba(255, 255, 255, 0.2);
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 0.9rem;
                backdrop-filter: blur(10px);
            }`;
            
        case 'minimal':
            return `
            .cv-minimal {
                font-family: 'Inter', sans-serif;
                line-height: 1.8;
                color: #333;
                padding: 60px;
                background: white;
            }
            
            .cv-minimal .header {
                margin-bottom: 40px;
                text-align: left;
            }
            
            .cv-minimal .name {
                font-size: 2.8rem;
                font-weight: 300;
                color: #000;
                margin-bottom: 5px;
                letter-spacing: -1px;
            }
            
            .cv-minimal .title {
                font-size: 1.1rem;
                color: #666;
                font-weight: 400;
                margin-bottom: 20px;
            }
            
            .cv-minimal .contact-info {
                font-size: 0.9rem;
                color: #888;
                margin-bottom: 30px;
            }
            
            .cv-minimal .contact-info span {
                margin-right: 20px;
            }
            
            .cv-minimal .section {
                margin-bottom: 40px;
            }
            
            .cv-minimal .section-title {
                font-size: 1rem;
                font-weight: 600;
                text-transform: uppercase;
                color: #000;
                margin-bottom: 20px;
                letter-spacing: 2px;
                border-bottom: 1px solid #e0e0e0;
                padding-bottom: 10px;
            }
            
            .cv-minimal .item-title {
                font-weight: 600;
                font-size: 1.05rem;
                color: #000;
            }
            
            .cv-minimal .item-period {
                color: #888;
                font-size: 0.9rem;
                float: right;
            }
            
            .cv-minimal .item-subtitle {
                color: #666;
                margin-bottom: 8px;
            }
            
            .cv-minimal .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 15px;
            }
            
            .cv-minimal .skill-tag {
                background: #f5f5f5;
                color: #333;
                padding: 8px 16px;
                border-radius: 4px;
                font-size: 0.9rem;
                font-weight: 500;
            }`;
            
        case 'executive':
            return `
            .cv-executive {
                font-family: 'Georgia', serif;
                line-height: 1.6;
                color: #2c3e50;
                padding: 50px;
                background: linear-gradient(to bottom, #f8f9fa 0%, white 20px);
                border: 2px solid #2c3e50;
            }
            
            .cv-executive .header {
                text-align: center;
                margin-bottom: 40px;
                border-bottom: 3px solid #2c3e50;
                padding-bottom: 30px;
            }
            
            .cv-executive .name {
                font-size: 3rem;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 10px;
                text-transform: uppercase;
                letter-spacing: 2px;
            }
            
            .cv-executive .title {
                font-size: 1.3rem;
                color: #34495e;
                font-style: italic;
                margin-bottom: 20px;
            }
            
            .cv-executive .contact-info {
                font-size: 0.95rem;
                color: #34495e;
            }
            
            .cv-executive .section-title {
                font-size: 1.4rem;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 25px;
                text-transform: uppercase;
                border-left: 5px solid #2c3e50;
                padding-left: 15px;
            }
            
            .cv-executive .item-title {
                font-weight: 700;
                font-size: 1.2rem;
                color: #2c3e50;
            }
            
            .cv-executive .item-period {
                font-style: italic;
                color: #7f8c8d;
                float: right;
            }
            
            .cv-executive .item-subtitle {
                font-weight: 600;
                color: #34495e;
                margin-bottom: 10px;
            }
            
            .cv-executive .skills-list {
                column-count: 2;
                column-gap: 30px;
            }
            
            .cv-executive .skill-item {
                margin-bottom: 8px;
                break-inside: avoid;
            }`;
            
        case 'developer':
            return `
            .cv-developer {
                font-family: 'Courier New', monospace;
                line-height: 1.6;
                color: #d4d4d4;
                padding: 40px;
                background: #1e1e1e;
            }
            
            .cv-developer .header {
                background: #2d2d30;
                padding: 30px;
                margin: -40px -40px 30px -40px;
                border-left: 5px solid #007acc;
            }
            
            .cv-developer .name {
                font-size: 2.5rem;
                font-weight: 700;
                color: #569cd6;
                margin-bottom: 10px;
            }
            
            .cv-developer .title {
                font-size: 1.1rem;
                color: #4ec9b0;
                margin-bottom: 15px;
            }
            
            .cv-developer .contact-info {
                font-size: 0.9rem;
                color: #9cdcfe;
            }
            
            .cv-developer .section-title {
                font-size: 1.3rem;
                font-weight: 700;
                color: #569cd6;
                margin-bottom: 20px;
                border-bottom: 2px solid #007acc;
                padding-bottom: 10px;
            }
            
            .cv-developer .item-title {
                font-weight: 700;
                color: #4ec9b0;
            }
            
            .cv-developer .item-period {
                color: #ce9178;
                float: right;
            }
            
            .cv-developer .item-subtitle {
                color: #9cdcfe;
                margin-bottom: 10px;
            }
            
            .cv-developer .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .cv-developer .skill-tag {
                background: #2d2d30;
                color: #4ec9b0;
                padding: 6px 12px;
                border-radius: 4px;
                border: 1px solid #007acc;
                font-family: 'Courier New', monospace;
                font-size: 0.9rem;
            }`;
            
        case 'designer':
            return `
            .cv-designer {
                font-family: 'Inter', sans-serif;
                line-height: 1.6;
                color: #333;
                padding: 0;
                background: white;
            }
            
            .cv-designer .header {
                background: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%);
                color: white;
                padding: 60px 40px;
                margin: 0;
                position: relative;
                overflow: hidden;
            }
            
            .cv-designer .header::before {
                content: '';
                position: absolute;
                top: -50%;
                right: -10%;
                width: 300px;
                height: 300px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 50%;
            }
            
            .cv-designer .name {
                font-size: 3.5rem;
                font-weight: 800;
                margin-bottom: 10px;
                position: relative;
                z-index: 1;
            }
            
            .cv-designer .title {
                font-size: 1.4rem;
                font-weight: 300;
                opacity: 0.9;
                margin-bottom: 20px;
            }
            
            .cv-designer .contact-info {
                font-size: 0.95rem;
                opacity: 0.9;
            }
            
            .cv-designer .section {
                padding: 40px;
                margin-bottom: 0;
            }
            
            .cv-designer .section-title {
                font-size: 2rem;
                font-weight: 800;
                color: #ff6b6b;
                margin-bottom: 30px;
                position: relative;
            }
            
            .cv-designer .section-title::after {
                content: '';
                position: absolute;
                bottom: -10px;
                left: 0;
                width: 60px;
                height: 4px;
                background: #feca57;
            }
            
            .cv-designer .item-title {
                font-weight: 700;
                font-size: 1.3rem;
                color: #333;
            }
            
            .cv-designer .item-period {
                color: #ff6b6b;
                font-weight: 600;
                float: right;
            }
            
            .cv-designer .item-subtitle {
                color: #666;
                margin-bottom: 15px;
                font-style: italic;
            }
            
            .cv-designer .skills-list {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }
            
            .cv-designer .skill-tag {
                background: linear-gradient(135deg, #ff6b6b 0%, #feca57 100%);
                color: white;
                padding: 12px 20px;
                border-radius: 25px;
                font-weight: 600;
                text-align: center;
            }`;
            
        case 'academic':
            return `
            .cv-academic {
                font-family: 'Times New Roman', serif;
                line-height: 1.8;
                color: #2c3e50;
                padding: 50px;
                background: white;
                border-top: 5px solid #2c3e50;
            }
            
            .cv-academic .header {
                text-align: center;
                margin-bottom: 50px;
            }
            
            .cv-academic .name {
                font-size: 2.5rem;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 5px;
                text-transform: uppercase;
            }
            
            .cv-academic .title {
                font-size: 1.2rem;
                color: #34495e;
                font-style: italic;
                margin-bottom: 25px;
            }
            
            .cv-academic .contact-info {
                font-size: 0.9rem;
                color: #7f8c8d;
                margin-bottom: 30px;
            }
            
            .cv-academic .section-title {
                font-size: 1.3rem;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 25px;
                text-transform: uppercase;
                border-bottom: 2px solid #2c3e50;
                padding-bottom: 8px;
            }
            
            .cv-academic .item-title {
                font-weight: 700;
                font-size: 1.1rem;
            }
            
            .cv-academic .item-period {
                font-style: italic;
                color: #7f8c8d;
                float: right;
            }
            
            .cv-academic .item-subtitle {
                font-weight: 600;
                color: #34495e;
                margin-bottom: 10px;
            }
            
            .cv-academic .skills-list {
                list-style-type: none;
                padding: 0;
            }
            
            .cv-academic .skill-item {
                margin-bottom: 8px;
                padding-left: 20px;
                position: relative;
            }
            
            .cv-academic .skill-item::before {
                content: '•';
                position: absolute;
                left: 0;
                color: #2c3e50;
                font-weight: bold;
            }`;
            
        case 'startup':
            return `
            .cv-startup {
                font-family: 'Inter', sans-serif;
                line-height: 1.6;
                color: #333;
                padding: 40px;
                background: #f8f9fa;
            }
            
            .cv-startup .header {
                background: white;
                padding: 40px;
                margin: -40px -40px 30px -40px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
                border-left: 6px solid #00d4aa;
            }
            
            .cv-startup .name {
                font-size: 2.8rem;
                font-weight: 800;
                color: #2c3e50;
                margin-bottom: 10px;
            }
            
            .cv-startup .title {
                font-size: 1.2rem;
                color: #00d4aa;
                font-weight: 600;
                margin-bottom: 20px;
            }
            
            .cv-startup .contact-info {
                font-size: 0.9rem;
                color: #7f8c8d;
            }
            
            .cv-startup .section {
                background: white;
                padding: 30px;
                margin-bottom: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            }
            
            .cv-startup .section-title {
                font-size: 1.4rem;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .cv-startup .section-title::before {
                content: '';
                width: 4px;
                height: 24px;
                background: #00d4aa;
                border-radius: 2px;
            }
            
            .cv-startup .item-title {
                font-weight: 700;
                font-size: 1.1rem;
                color: #2c3e50;
            }
            
            .cv-startup .item-period {
                color: #00d4aa;
                font-weight: 600;
                float: right;
            }
            
            .cv-startup .item-subtitle {
                color: #7f8c8d;
                margin-bottom: 10px;
            }
            
            .cv-startup .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
            }
            
            .cv-startup .skill-tag {
                background: #e8f8f5;
                color: #00d4aa;
                padding: 8px 16px;
                border-radius: 20px;
                font-weight: 600;
                border: 2px solid #00d4aa;
            }`;
            
        case 'dark':
            return `
            .cv-dark {
                font-family: 'Inter', sans-serif;
                line-height: 1.6;
                color: #e0e0e0;
                padding: 40px;
                background: #121212;
            }
            
            .cv-dark .header {
                text-align: center;
                margin-bottom: 40px;
                padding-bottom: 30px;
                border-bottom: 2px solid #333;
            }
            
            .cv-dark .name {
                font-size: 3rem;
                font-weight: 700;
                color: #ffffff;
                margin-bottom: 10px;
            }
            
            .cv-dark .title {
                font-size: 1.3rem;
                color: #bb86fc;
                margin-bottom: 20px;
            }
            
            .cv-dark .contact-info {
                font-size: 0.9rem;
                color: #888;
            }
            
            .cv-dark .section {
                margin-bottom: 35px;
            }
            
            .cv-dark .section-title {
                font-size: 1.5rem;
                font-weight: 700;
                color: #bb86fc;
                margin-bottom: 25px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .cv-dark .item-title {
                font-weight: 700;
                font-size: 1.2rem;
                color: #ffffff;
            }
            
            .cv-dark .item-period {
                color: #03dac6;
                float: right;
            }
            
            .cv-dark .item-subtitle {
                color: #bb86fc;
                margin-bottom: 15px;
            }
            
            .cv-dark .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .cv-dark .skill-tag {
                background: #2d2d2d;
                color: #03dac6;
                padding: 8px 16px;
                border-radius: 6px;
                border: 1px solid #03dac6;
                font-weight: 500;
            }`;
            
        default:
            return '';
    }
}

// Configuration des clés API PDFShift
const PDFSHIFT_API_KEYS = [
    {
        name: 'API Key 1',
        key: 'DP.CPxpjgbOMcZ7SB4ehbysarqPejXBWp9axoTW1iHjKCgLSKliwG4xTIBi',
        fullKey: 'DP.CPxpjgbOMcZ7SB4ehbysarqPejXBWp9axoTW1iHjKCgLSKliwG4xTIBi',
        status: 'active'
    },
    {
        name: 'API Key 2',
        key: 'DP.MivFwv8Gc/GzUJ6uHAaVWfDqPkX5X+YLUHKBvfvW7ta9RriUBeOtrqQy',
        fullKey: 'DP.MivFwv8Gc/GzUJ6uHAaVWfDqPkX5X+YLUHKBvfvW7ta9RriUBeOtrqQy',
        status: 'active'
    },
    {
        name: 'API Key 3',
        key: 'DP.Nc43qxO7YLPymQVRMD5T07Ler/k4e0TY+EkOQOu8gKSHTbWtvqQbfsTA',
        fullKey: 'DP.Nc43qxO7YLPymQVRMD5T07Ler/k4e0TY+EkOQOu8gKSHTbWtvqQbfsTA',
        status: 'active'
    }
];

// Gestionnaire de clés API
class APIKeyManager {
    constructor() {
        this.currentKeyIndex = 0;
        this.failedKeys = new Set();
    }
    
    getNextKey() {
        // Trouver la prochaine clé active qui n'a pas échoué
        for (let i = 0; i < PDFSHIFT_API_KEYS.length; i++) {
            const index = (this.currentKeyIndex + i) % PDFSHIFT_API_KEYS.length;
            const keyInfo = PDFSHIFT_API_KEYS[index];
            
            if (keyInfo.status === 'active' && !this.failedKeys.has(index)) {
                this.currentKeyIndex = index;
                return keyInfo;
            }
        }
        
        // Si toutes les clés ont échoué, réinitialiser et réessayer
        this.failedKeys.clear();
        this.currentKeyIndex = 0;
        return PDFSHIFT_API_KEYS[0];
    }
    
    markKeyAsFailed(index) {
        this.failedKeys.add(index);
        console.log(`Clé API ${PDFSHIFT_API_KEYS[index].name} marquée comme échouée`);
    }
    
    resetFailedKeys() {
        this.failedKeys.clear();
        console.log('Réinitialisation des clés API échouées');
    }
}

const apiKeyManager = new APIKeyManager();

// Télécharger en PDF avec rotation des clés API
async function downloadPDF() {
    const element = document.getElementById('cvPreview');
    
    // Vérifier si le CV est vide
    if (!element.innerHTML.trim() || element.innerHTML.includes('Le CV sera généré ici')) {
        alert('Veuillez d\'abord remplir vos informations et générer le CV avant de le télécharger.');
        return;
    }
    
    // Afficher un message de chargement
    const originalText = document.getElementById('downloadPDF').innerHTML;
    document.getElementById('downloadPDF').innerHTML = '<i class="bi bi-hourglass-split"></i> Génération PDF...';
    document.getElementById('downloadPDF').disabled = true;
    
    // Préparer le HTML complet avec styles
    const template = document.getElementById('templateSelect').value;
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>CV</title>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css">
            <style>
                ${getTemplateCSS(template)}
                body { font-family: 'Inter', sans-serif; margin: 0; padding: 20px; }
                .item-description { margin-bottom: 10px; line-height: 1.5; }
                .item-link a { color: inherit; text-decoration: none; }
                .item-link a:hover { text-decoration: underline; }
            </style>
        </head>
        <body>
            ${element.innerHTML}
        </body>
        </html>
    `;
    
    // Essayer avec les clés API
    let success = false;
    let lastError = null;
    
    for (let attempt = 0; attempt < PDFSHIFT_API_KEYS.length && !success; attempt++) {
        const keyInfo = apiKeyManager.getNextKey();
        
        try {
            console.log(`Tentative avec ${keyInfo.name}...`);
            document.getElementById('downloadPDF').innerHTML = `<i class="bi bi-hourglass-split"></i> Génération (${keyInfo.name})...`;
            
            const response = await fetch('https://api.pdfshift.io/v3/convert/pdf', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${keyInfo.fullKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    source: htmlContent,
                    filename: 'CV.pdf',
                    format: 'A4',
                    margin: '10mm',
                    print_background: true,
                    landscape: false
                })
            });
            
            if (response.ok) {
                // Télécharger le PDF
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'CV.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                
                success = true;
                console.log(`Succès avec ${keyInfo.name}`);
                
                // Afficher le succès
                document.getElementById('downloadPDF').innerHTML = '<i class="bi bi-check-circle"></i> PDF généré !';
                setTimeout(() => {
                    document.getElementById('downloadPDF').innerHTML = originalText;
                    document.getElementById('downloadPDF').disabled = false;
                }, 2000);
                
            } else {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
        } catch (error) {
            console.error(`Erreur avec ${keyInfo.name}:`, error);
            lastError = error;
            apiKeyManager.markKeyAsFailed(PDFSHIFT_API_KEYS.indexOf(keyInfo));
            
            // Attendre un peu avant de réessayer avec une autre clé
            if (attempt < PDFSHIFT_API_KEYS.length - 1) {
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }
    }
    
    // Si toutes les clés API ont échoué, essayer avec html2pdf.js
    if (!success) {
        console.error('Toutes les clés API ont échoué, utilisation de html2pdf.js en secours');
        document.getElementById('downloadPDF').innerHTML = '<i class="bi bi-hourglass-split"></i> Génération (secours)...';
        
        try {
            const opt = {
                margin: 10,
                filename: 'CV.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };
            
            await html2pdf().set(opt).from(element).save();
            
            document.getElementById('downloadPDF').innerHTML = '<i class="bi bi-check-circle"></i> PDF généré (secours)';
            setTimeout(() => {
                document.getElementById('downloadPDF').innerHTML = originalText;
                document.getElementById('downloadPDF').disabled = false;
            }, 2000);
            
        } catch (fallbackError) {
            console.error('Erreur même avec html2pdf.js:', fallbackError);
            alert('Erreur lors de la génération du PDF. Veuillez réessayer plus tard.');
            document.getElementById('downloadPDF').innerHTML = originalText;
            document.getElementById('downloadPDF').disabled = false;
        }
    }
}

// Sauvegarder les données
function saveData() {
    const data = getFormData();
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'cv-data.json';
    link.click();
}

// Charger les données
function loadData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = function(event) {
            try {
                const data = JSON.parse(event.target.result);
                populateForm(data);
                generateCV();
            } catch (error) {
                alert('Erreur lors du chargement du fichier. Veuillez vérifier le format.');
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// Remplir le formulaire avec les données chargées
function populateForm(data) {
    // Informations personnelles
    document.getElementById('fullName').value = data.fullName || '';
    document.getElementById('title').value = data.title || '';
    document.getElementById('email').value = data.email || '';
    document.getElementById('phone').value = data.phone || '';
    document.getElementById('address').value = data.address || '';
    document.getElementById('linkedin').value = data.linkedin || '';
    document.getElementById('github').value = data.github || '';
    document.getElementById('summary').value = data.summary || '';
    
    // Vider les sections existantes
    document.getElementById('experienceList').innerHTML = '';
    document.getElementById('educationList').innerHTML = '';
    document.getElementById('technicalSkills').innerHTML = '';
    document.getElementById('languages').innerHTML = '';
    document.getElementById('projectsList').innerHTML = '';
    
    // Ajouter les expériences
    data.experience.forEach(exp => {
        addExperienceItem();
        const lastExp = document.querySelector('.experience-item:last-child');
        lastExp.querySelector('input[name="expTitle[]"]').value = exp.title;
        lastExp.querySelector('input[name="expCompany[]"]').value = exp.company;
        lastExp.querySelector('input[name="expPeriod[]"]').value = exp.period;
        lastExp.querySelector('textarea[name="expDescription[]"]').value = exp.description;
    });
    
    // Ajouter les formations
    data.education.forEach(edu => {
        addEducationItem();
        const lastEdu = document.querySelector('.education-item:last-child');
        lastEdu.querySelector('input[name="eduDegree[]"]').value = edu.degree;
        lastEdu.querySelector('input[name="eduSchool[]"]').value = edu.school;
        lastEdu.querySelector('input[name="eduPeriod[]"]').value = edu.period;
        lastEdu.querySelector('textarea[name="eduDescription[]"]').value = edu.description;
    });
    
    // Ajouter les compétences techniques
    data.technicalSkills.forEach(skill => {
        addSkillItem('technicalSkills', 'technicalSkill[]');
        const lastSkill = document.querySelector('#technicalSkills .skill-item:last-child input');
        lastSkill.value = skill;
    });
    
    // Ajouter les langues
    data.languages.forEach(lang => {
        addSkillItem('languages', 'language[]');
        const lastLang = document.querySelector('#languages .skill-item:last-child input');
        lastLang.value = lang;
    });
    
    // Ajouter les projets
    data.projects.forEach(project => {
        addProjectItem();
        const lastProject = document.querySelector('.project-item:last-child');
        lastProject.querySelector('input[name="projectName[]"]').value = project.name;
        lastProject.querySelector('textarea[name="projectDescription[]"]').value = project.description;
        lastProject.querySelector('input[name="projectTech[]"]').value = project.technologies;
        lastProject.querySelector('input[name="projectLink[]"]').value = project.link;
    });
}

// Fonction de debounce pour éviter les générations trop fréquentes
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Template Minimaliste
function generateMinimalTemplate(data) {
    return `
        <div class="cv-minimal">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Titre Professionnel'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Résumé</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences</h2>
                ${data.technicalSkills.length > 0 ? `
                    <div class="skills-list">
                        ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <div class="skills-list">
                        ${data.languages.map(lang => `<span class="skill-tag">${lang}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Template Exécutif
function generateExecutiveTemplate(data) {
    return `
        <div class="cv-executive">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Titre Professionnel'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Résumé Professionnel</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience Professionnelle</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation Académique</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences et Qualifications</h2>
                ${data.technicalSkills.length > 0 ? `
                    <h3>Compétences Professionnelles</h3>
                    <ul class="skills-list">
                        ${data.technicalSkills.map(skill => `<li class="skill-item">${skill}</li>`).join('')}
                    </ul>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <h3>Langues</h3>
                    <ul class="skills-list">
                        ${data.languages.map(lang => `<li class="skill-item">${lang}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets Notables</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Template Développeur
function generateDeveloperTemplate(data) {
    return `
        <div class="cv-developer">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">&lt;${data.title || 'Développeur'}&gt;</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">// À propos</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 ? `
            <div class="section">
                <h2 class="section-title">// Compétences techniques</h2>
                <div class="skills-list">
                    ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">// Expérience professionnelle</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">// Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">// Voir le code</a></div>` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">// Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Template Designer
function generateDesignerTemplate(data) {
    return `
        <div class="cv-designer">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Designer Créatif'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Mon Histoire</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Parcours Professionnel</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Créations</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir le projet</a></div>` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Outils & Compétences</h2>
                ${data.technicalSkills.length > 0 ? `
                    <div class="skills-list">
                        ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <div class="skills-list">
                        ${data.languages.map(lang => `<span class="skill-tag">${lang}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Template Académique
function generateAcademicTemplate(data) {
    return `
        <div class="cv-academic">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Chercheur'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Résumé Académique</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation Académique</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience de Recherche</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Publications et Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir la publication</a></div>` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences et Langues</h2>
                ${data.technicalSkills.length > 0 ? `
                    <h3>Compétences de Recherche</h3>
                    <ul class="skills-list">
                        ${data.technicalSkills.map(skill => `<li class="skill-item">${skill}</li>`).join('')}
                    </ul>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <h3>Langues</h3>
                    <ul class="skills-list">
                        ${data.languages.map(lang => `<li class="skill-item">${lang}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
            ` : ''}
        </div>
    `;
}

// Template Startup
function generateStartupTemplate(data) {
    return `
        <div class="cv-startup">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Entrepreneur'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Vision</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets Entrepreneuriaux</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir le projet</a></div>` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience Professionnelle</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences Clés</h2>
                ${data.technicalSkills.length > 0 ? `
                    <div class="skills-list">
                        ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <div class="skills-list">
                        ${data.languages.map(lang => `<span class="skill-tag">${lang}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Template Sombre
function generateDarkTemplate(data) {
    return `
        <div class="cv-dark">
            <div class="header">
                <h1 class="name">${data.fullName || 'Votre Nom'}</h1>
                <div class="title">${data.title || 'Professionnel'}</div>
                <div class="contact-info">
                    ${data.email ? `<span><i class="bi bi-envelope"></i> ${data.email}</span>` : ''}
                    ${data.phone ? `<span><i class="bi bi-telephone"></i> ${data.phone}</span>` : ''}
                    ${data.address ? `<span><i class="bi bi-geo-alt"></i> ${data.address}</span>` : ''}
                    ${data.linkedin ? `<span><i class="bi bi-linkedin"></i> ${data.linkedin}</span>` : ''}
                    ${data.github ? `<span><i class="bi bi-github"></i> ${data.github}</span>` : ''}
                </div>
            </div>
            
            ${data.summary ? `
            <div class="section">
                <h2 class="section-title">Profil</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Expérience</h2>
                ${data.experience.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title}</div>
                        <div class="item-period">${exp.period}</div>
                        <div class="item-subtitle">${exp.company}</div>
                        <div class="item-description">${exp.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Formation</h2>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree}</div>
                        <div class="item-period">${edu.period}</div>
                        <div class="item-subtitle">${edu.school}</div>
                        <div class="item-description">${edu.description.replace(/\n/g, '<br>')}</div>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.technicalSkills.length > 0 || data.languages.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Compétences</h2>
                ${data.technicalSkills.length > 0 ? `
                    <div class="skills-list">
                        ${data.technicalSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                ` : ''}
                ${data.languages.length > 0 ? `
                    <div class="skills-list">
                        ${data.languages.map(lang => `<span class="skill-tag">${lang}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            ` : ''}
            
            ${data.projects.length > 0 ? `
            <div class="section">
                <h2 class="section-title">Projets</h2>
                ${data.projects.map(project => `
                    <div class="project-item">
                        <div class="item-title">${project.name}</div>
                        <div class="item-period">${project.technologies}</div>
                        <div class="item-description">${project.description.replace(/\n/g, '<br>')}</div>
                        ${project.link ? `<div class="item-link"><a href="${project.link}" target="_blank">Voir le projet</a></div>` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    `;
}

// Initialisation
generateCV();
