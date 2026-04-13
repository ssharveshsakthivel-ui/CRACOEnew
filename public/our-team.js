const teamMembers = [
    { name: "Sharvesh", role: "Founder", linkedin: "https://www.linkedin.com/in/s-sharvesh/", instagram: "https://www.instagram.com/_shxrvesh_/" },
    { name: "SivaDharana", role: "Co Founder", linkedin: "https://www.linkedin.com/in/siva-dharana-622231314/", instagram: "https://www.instagram.com/dhara_11_11?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
    { name: "Sreejith", role: "Co Founder", linkedin: "https://www.linkedin.com/in/sreejith-s-288029290/", instagram: "https://www.instagram.com/carino_sj_01/" },
    { name: "Shreevardhann", role: "CTO", linkedin: "https://www.linkedin.com/in/shreevardhann-a-955848348", instagram: "https://www.instagram.com/shreevardhann_a" },
    { name: "Shalini", role: "Marketing Manager", linkedin: "#", instagram: "#" },
    { name: "Sujithra", role: "DEV TL", linkedin: "#", instagram: "#" },
    { name: "Sakthivel S M", role: "Co Founder", linkedin: "https://www.linkedin.com/in/sakthivelmeganathan/", instagram: "https://www.instagram.com/s_akthi_.07/" },
];

const cards = document.querySelectorAll(".card");
const dots = document.querySelectorAll(".dot");
const memberName = document.querySelector(".member-name");
const memberRole = document.querySelector(".member-role");
const memberSocial = document.querySelector(".member-social");
const leftBtn = document.querySelector(".nav-arrow.left");
const rightBtn = document.querySelector(".nav-arrow.right");

let currentIndex = 0;

function updateCarousel(newIndex) {
    currentIndex = (newIndex + cards.length) % cards.length;

    cards.forEach((card, i) => {
        card.classList.remove("center", "left-1", "left-2", "right-1", "right-2", "hidden");
        const offset = (i - currentIndex + cards.length) % cards.length;

        if (offset === 0) {
            card.classList.add("center");
        } else if (offset === 1) {
            card.classList.add("right-1");
        } else if (offset === 2) {
            card.classList.add("right-2");
        } else if (offset === cards.length - 1) {
            card.classList.add("left-1");
        } else if (offset === cards.length - 2) {
            card.classList.add("left-2");
        } else {
            card.classList.add("hidden");
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    if (teamMembers[currentIndex]) {
        if (memberName) memberName.textContent = teamMembers[currentIndex].name;
        if (memberRole) memberRole.textContent = teamMembers[currentIndex].role;
        
        if (memberSocial) {
            memberSocial.innerHTML = `
              <a href="${teamMembers[currentIndex].linkedin}" target="_blank" style="color: black; font-size: 20px; transition: color 0.3s ease;">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="${teamMembers[currentIndex].instagram}" target="_blank" style="color: black; font-size: 20px; transition: color 0.3s ease;">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            `;
            
            const socialLinks = memberSocial.querySelectorAll('a');
            socialLinks.forEach(link => {
                link.onmouseover = () => link.style.color = '#555';
                link.onmouseout = () => link.style.color = 'black';
            });
        }
    }
}

leftBtn?.addEventListener("click", () => updateCarousel(currentIndex - 1));
rightBtn?.addEventListener("click", () => updateCarousel(currentIndex + 1));

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => updateCarousel(i));
});

// Initialize
updateCarousel(0);
