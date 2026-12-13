const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('#main-nav');

menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
});

// Pledge counter
const pledgeBtn = document.querySelector('.pledge-btn');
const pledgeCount = document.getElementById('pledge-count');

if (pledgeBtn && pledgeCount) {
  let count = Number(localStorage.getItem('pledgeCount')) ||
    Number(pledgeCount.textContent.replace(/,/g, ''));
  pledgeCount.textContent = count.toLocaleString('en-US');
  if (localStorage.getItem('pledged')) pledgeBtn.disabled = true;

  pledgeBtn.addEventListener('click', () => {
    count++;
    pledgeCount.textContent = count.toLocaleString('en-US');
    localStorage.setItem('pledgeCount', count);
    localStorage.setItem('pledged', 'yes');
    pledgeBtn.disabled = true;
  });
}

// Footer email form
const footerForm = document.getElementById('footer-form');
const footerEmail = document.getElementById('footer-email');
const footerMsg = document.getElementById('footer-msg');

if (footerForm && footerEmail && footerMsg) {
  footerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = footerEmail.value.trim();
    if (!email || !footerEmail.checkValidity()) {
      footerMsg.textContent = 'Please enter a valid email address.';
      return;
    }
    footerMsg.textContent = 'Thanks — you are on the list!';
    footerForm.reset();
  });
}

// Contact form (Contact page)
const contactForm = document.getElementById('contact-form');
const contactName = document.getElementById('contact-name');
const contactEmail = document.getElementById('contact-email');
const contactTopic = document.getElementById('contact-topic');
const contactMessage = document.getElementById('contact-message');
const contactMsg = document.getElementById('contact-msg');

if (
  contactForm &&
  contactName &&
  contactEmail &&
  contactTopic &&
  contactMessage &&
  contactMsg
) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactName.value.trim()) {
      contactMsg.textContent = 'Please enter your name.';
      contactName.focus();
      return;
    }

    if (!contactEmail.value.trim() || !contactEmail.checkValidity()) {
      contactMsg.textContent = 'Please enter a valid email address.';
      contactEmail.focus();
      return;
    }

    if (!contactTopic.value) {
      contactMsg.textContent = 'Please choose a topic.';
      contactTopic.focus();
      return;
    }

    if (contactMessage.value.trim().length < 10) {
      contactMsg.textContent =
        'Please write a message of at least 10 characters.';
      contactMessage.focus();
      return;
    }

    contactMsg.textContent =
      'Thanks — your message passed the demo check. This class form does not send or store messages, so please use the project links if you need a reply.';
    contactForm.reset();
  });
}


// Accordion (FAQ page)
const buttons = document.querySelectorAll('.accordion button');
buttons.forEach((button) => {
    button.addEventListener('click', () => {
        // 1. Remember whether THIS one was open — before touching anything
        const wasExpanded = button.getAttribute('aria-expanded') === 'true';

        // 2. Close everything, no exceptions
        buttons.forEach((other) => {
            other.setAttribute('aria-expanded', 'false');
            document.getElementById(other.getAttribute('aria-controls')).hidden = true;
        });

        // 3. Open the clicked one — but only if it wasn't already open
        if (!wasExpanded) {
            button.setAttribute('aria-expanded', 'true');
            document.getElementById(button.getAttribute('aria-controls')).hidden = false;
        }
    });
});
