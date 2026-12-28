const filterButtons = document.querySelectorAll('.category');
const foodCards = document.querySelectorAll('.food-card2');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
       
        document.querySelector('.category.active').classList.remove('active');
        
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        foodCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            if (filterValue === 'all' || cardCategory === filterValue) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});