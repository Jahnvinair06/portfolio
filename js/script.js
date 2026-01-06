// Simple JavaScript for portfolio interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add click event to project titles for expansion
    const projectTitles = document.querySelectorAll('.project h3');
    
    projectTitles.forEach(title => {
        title.addEventListener('click', function() {
            const project = this.parentElement;
            const description = project.querySelector('p');
            
            if (description.style.display === 'none' || description.style.display === '') {
                description.style.display = 'block';
            } else {
                description.style.display = 'none';
            }
        });
    });

    // Add smooth scrolling for internal links (if any)
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add a subtle animation to articles on load
    const articles = document.querySelectorAll('article');
    articles.forEach((article, index) => {
        article.style.opacity = '0';
        article.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            article.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            article.style.opacity = '1';
            article.style.transform = 'translateY(0)';
        }, index * 100);
    });
});