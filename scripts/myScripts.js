document.addEventListener('DOMContentLoaded', function() {
    new bootstrap.ScrollSpy(document.body, {target: '#navbar-main'});
    //feature 1 filter projects by category
    const projects = document.querySelectorAll('.project-item');
    const filterButtons = document.querySelectorAll('[data-filter]');

    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const category = button.dataset.filter;

            projects.forEach(function(project) {
                const matchesCategory = category === 'all' || project.dataset.category === category;
                project.classList.toggle('d-none', !matchesCategory);
            });

            filterButtons.forEach(function(otherButton) {
                const isSelected = otherButton === button;
                otherButton.classList.toggle('active', isSelected);
                otherButton.classList.toggle('btn-dark', isSelected);
                otherButton.classList.toggle('btn-outline-dark', !isSelected);
            });

        });
    });

    //feature 2 fill the project modal
    const projectModal = document.getElementById('projectModal');

    projectModal.addEventListener('show.bs.modal', function(event) {
        const button = event.relatedTarget;
        document.getElementById('projectModalTitle').textContent = button.dataset.title; 
        document.getElementById('projectModalDescription').textContent = button.dataset.description;
    });

});