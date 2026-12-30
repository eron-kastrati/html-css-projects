
// 1. filtrimi i menu.html
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Hiq klasën active nga butoni i vjetër dhe shtoja butonit të klikuar
            document.querySelector('.filter-btn.active').classList.remove('active');
            button.classList.add('active');

            const targetCategory = button.getAttribute('data-target');

            // zhduk ose shfaq produktet sipas kategoris se klikuar
            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (targetCategory === 'all' || targetCategory === itemCategory) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}


// 2. validimi i forms per rezervim

const resForm = document.getElementById('reservationForm');
const feedback = document.getElementById('formFeedback');

// shfaq nje mesazh gabimi nen forme
function showError(message) {
    feedback.style.backgroundColor = "#ffccd5";
    feedback.style.color = "#c9184a";
    feedback.textContent = message;
}

// tekst me shkronja te trasha. textContent, qe emri te mos lexohet si HTML
function bold(text) {
    const element = document.createElement('strong');
    element.textContent = text;
    return element;
}

if (resForm) {
    // nuk lejohen datat e kaluara ne kalendar
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    document.getElementById('resDate').min = `${today.getFullYear()}-${month}-${day}`;

    resForm.addEventListener('submit', (e) => {
        e.preventDefault(); // ndalon refresh te faqes automatikisht
        
        const name = document.getElementById('resName').value.trim();
        const date = document.getElementById('resDate').value;
        const time = document.getElementById('resTime').value;

        // kontroll per emrin , min 3 shkronja
        if (name.length < 3) {
            showError("Please enter a valid name (at least 3 characters).");
            return;
        }

        // kontroll qe data dhe ora te mos kene kaluar
        if (new Date(`${date}T${time}`) < new Date()) {
            showError("Please choose a date and time in the future.");
            return;
        }

        // shfaqje e mesazhit dinamik
        feedback.style.backgroundColor = "#d8f3dc";
        feedback.style.color = "#1b4332";
        feedback.replaceChildren(
            'Thank you ', bold(name), ', your table is requested for ', bold(date), ' at ', bold(time), '.'
        );
        
        // pastron formen pasi kryhet
        resForm.reset();
    });
}