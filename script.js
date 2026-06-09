// =========================
// LIVE CLOCK
// =========================

function updateClock() {

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById('clock').textContent =
        `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);


// =========================
// SECTION SWITCHING
// =========================

const navButtons =
    document.querySelectorAll('.nav-btn');

const sections =
    document.querySelectorAll('.content-section');

navButtons.forEach(button => {

    button.addEventListener('click', () => {

        const targetSection =
            button.getAttribute('data-section');

        sections.forEach(section => {

            section.classList.remove('active');

        });

        document
            .getElementById(targetSection)
            .classList.add('active');

    });

});


// =========================
// CONTACT MODAL
// =========================

const modal =
    document.getElementById('contactModal');

const contactBtn =
    document.getElementById('contactBtn');

const closeBtn =
    document.querySelector('.close-btn');


contactBtn.addEventListener('click', () => {

    modal.style.display = 'block';

});


closeBtn.addEventListener('click', () => {

    modal.style.display = 'none';

});


window.addEventListener('click', (event) => {

    if (event.target === modal) {

        modal.style.display = 'none';

    }

});


// =========================
// ACTIVE SIDEBAR BUTTON
// =========================

navButtons.forEach(button => {

    button.addEventListener('click', () => {

        navButtons.forEach(btn => {

            btn.classList.remove('selected');

        });

        button.classList.add('selected');

    });

});


// =========================
// DEFAULT BUTTON
// =========================

document
.querySelector('[data-section="about"]')
.classList.add('selected');
const skillData = {

html: `
<h3>HTML</h3>

<p><strong>Experience:</strong> Intermediate</p>

<p>
Built responsive web pages and user interfaces
using HTML5.
</p>
`,

css: `
<h3>CSS</h3>

<p><strong>Experience:</strong> Intermediate</p>

<p>
Created modern layouts using Flexbox,
Grid and animations.
</p>
`,

javascript: `
<h3>JavaScript</h3>

<p><strong>Experience:</strong> Beginner</p>

<p>
Used JavaScript to create interactive
website functionality.
</p>
`,

cpp: `
<h3>C++</h3>

<p><strong>Experience:</strong> Intermediate</p>

<p>
Learned OOP, problem solving and data
structures through C++.
</p>
`
};

const skillButtons =
document.querySelectorAll('.skill-btn');

const skillDetails =
document.getElementById('skillDetails');

skillButtons.forEach(button => {

button.addEventListener('click', () => {

const skill =
button.dataset.skill;

skillDetails.innerHTML =
skillData[skill];

});

});

const courseData = {

pf: `
<h3>Programming Fundamentals</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Learned programming basics including variables,
conditions, loops, functions and problem solving.
</p>
`,

oop: `
<h3>Object Oriented Programming</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Studied classes, objects, inheritance,
polymorphism and encapsulation using C++.
</p>
`,

ds: `
<h3>Data Structures</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Learned arrays, linked lists, stacks,
queues, trees and searching algorithms.
</p>
`,

db: `
<h3>Database Systems</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Designed databases and wrote SQL queries
for data management.
</p>
`,

se: `
<h3>Software Engineering</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Learned software development lifecycle,
project planning and documentation.
</p>
`,

os: `
<h3>Operating Systems</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Studied process management,
memory management and scheduling.
</p>
`,

cn: `
<h3>Computer Networks</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Learned network models, protocols,
routing and communication concepts.
</p>
`,

we: `
<h3>Web Engineering</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Built modern web applications using
HTML, CSS and JavaScript.
</p>
`,

hrm: `
<h3>Human Resource Management</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Studied recruitment, leadership,
motivation and organizational management.
</p>
`,

re: `
<h3>Requirements Engineering</h3>

<p><strong>Status:</strong> Completed</p>

<p>
Learned requirements gathering,
analysis, SRS documentation and use cases.
</p>
`
};

const courseButtons =
document.querySelectorAll('.course-btn');

const courseDetails =
document.getElementById('courseDetails');

courseButtons.forEach(button => {

    button.addEventListener('click', () => {

        courseButtons.forEach(btn => {
            btn.classList.remove('active-course');
        });

        button.classList.add('active-course');

        const course =
        button.dataset.course;

        courseDetails.innerHTML =
        courseData[course];

    });

});

const images =
document.querySelectorAll('.clickable-image');

const imageModal =
document.getElementById('imageModal');

const expandedImage =
document.getElementById('expandedImage');

const imageClose =
document.querySelector('.image-close');


images.forEach(image => {

    image.addEventListener('click', () => {

        expandedImage.src = image.src;

        imageModal.style.display = 'flex';

    });

});


imageClose.addEventListener('click', () => {

    imageModal.style.display = 'none';

});


imageModal.addEventListener('click', (event) => {

    if(event.target === imageModal){

        imageModal.style.display = 'none';

    }

});