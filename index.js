const tablinks = document.getElementsByClassName('tab-links');
const tabcontents = document.getElementsByClassName('tabs-contents');

function opentab(tabname, trigger) {
	for (const tablink of tablinks) {
		tablink.classList.remove('active-link');
		tablink.setAttribute('aria-selected', 'false');
	}
	for (const tabcontent of tabcontents) {
		tabcontent.classList.remove('active-tab');
	}
	trigger.classList.add('active-link');
	trigger.setAttribute('aria-selected', 'true');
	document.getElementById(tabname).classList.add('active-tab');
}

function opennav() {
	document.body.classList.add('menu-open');
	const toggle = document.getElementById('fa-ba');
	if (toggle) toggle.setAttribute('aria-expanded', 'true');
}

function closenav() {
	document.body.classList.remove('menu-open');
	const toggle = document.getElementById('fa-ba');
	if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

// Close the mobile menu with the Escape key for keyboard users
document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape') closenav();
});
