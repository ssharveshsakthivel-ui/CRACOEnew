// ==========================================
//  CRACOE - CERTIFICATE VERIFICATION LOGIC
// ==========================================

import { createClient } from '@supabase/supabase-js';
import CryptoJS from 'crypto-js';

// 1. Initialize Supabase Client
const supabaseUrl = 'https://anfmuluqorwrifxjdabc.supabase.co';
const supabaseKey = 'sb_publishable_CmIVTG4Jpx2vzXmBcHFg-w_X5EjpcCm';
const supabase = createClient(supabaseUrl, supabaseKey);

// Private Cryptographic Ledger Key (AES-256)
const secureSecretKey = 'cracoe-secret-cryptographic-ledger-key-foundsh4506-2026';

// Cryptographic Helper Functions
function safeDecrypt(ciphertext, key) {
    if (!ciphertext) return '';
    if (typeof ciphertext !== 'string') return ciphertext;
    
    // Check for CryptoJS / OpenSSL salt prefix 'U2FsdGVkX1'
    if (ciphertext.startsWith('U2FsdGVkX1')) {
        try {
            const bytes = CryptoJS.AES.decrypt(ciphertext, key);
            const decrypted = bytes.toString(CryptoJS.enc.Utf8);
            if (decrypted) {
                return decrypted;
            }
        } catch (e) {
            console.error('Decryption failed, falling back to raw data:', e);
        }
    }
    return ciphertext;
}

document.addEventListener('DOMContentLoaded', () => {
    // Immediate Redirect safeguard: Forward secure credential queries to the unified Careers interface
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');
    if (idParam) {
        const printParam = urlParams.get('print') === 'true' ? '&print=true' : '';
        window.location.replace(`careers.html?id=${idParam}${printParam}`);
        return;
    }

    // Top Bar Dynamic Time Utility
    function updateTime() {
        const timeElement = document.getElementById('lux-time');
        if (timeElement) {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            timeElement.textContent = `INR ${hours}:${minutes}:${seconds} GMT +5:30`;
        }
    }
    setInterval(updateTime, 1000);
    updateTime();

    // 2. Interactive Background Canvas Particle Network
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.4 + 0.2;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Subtle attraction to mouse coordinates
                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    const angle = Math.atan2(dy, dx);
                    this.vx += Math.cos(angle) * 0.01;
                    this.vy += Math.sin(angle) * 0.01;
                }
                this.vx *= 0.98;
                this.vy *= 0.98;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < 80; i++) {
            particles.push(new Particle());
        }

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animate() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Connect close particles
            particles.forEach((p1, idx) => {
                particles.slice(idx + 1).forEach(p2 => {
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - dist / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // 3. Editorial Navbar Open/Close Logic
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menuClose');
    const menuCloseMobile = document.querySelector('.menu-close-mobile');
    const menuOverlay = document.getElementById('menu-overlay');
    const desktopMenu = document.querySelector('.desktop-menu');
    const mobileMenu = document.querySelector('.mobile-menu');

    // Stop scroll propagation to prevent Lenis/body scroll-locking from hijacking overlay scroll
    if (menuOverlay) {
        menuOverlay.addEventListener('wheel', (e) => e.stopPropagation(), { passive: true });
        menuOverlay.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
    }

    function showMenu() {
        if (!menuOverlay) return;
        menuOverlay.style.display = 'block';
        menuOverlay.classList.add('entering');
        menuOverlay.classList.remove('exiting');

        if (window.innerWidth > 768) {
            if (desktopMenu) desktopMenu.style.display = 'block';
            if (mobileMenu) mobileMenu.style.display = 'none';
        } else {
            if (desktopMenu) desktopMenu.style.display = 'none';
            if (mobileMenu) mobileMenu.style.display = 'block';
        }
        document.body.style.overflow = 'hidden';
    }

    function hideMenu() {
        if (!menuOverlay) return;
        menuOverlay.classList.add('exiting');
        menuOverlay.classList.remove('entering');
        setTimeout(() => {
            menuOverlay.style.display = 'none';
            document.body.style.overflow = '';
        }, 600);
    }

    if (menuToggle) menuToggle.addEventListener('click', showMenu);
    if (menuClose) menuClose.addEventListener('click', hideMenu);
    if (menuCloseMobile) menuCloseMobile.addEventListener('click', hideMenu);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOverlay && menuOverlay.style.display === 'block') {
            hideMenu();
        }
    });

    // 4. Core Supabase Verification Query logic
    const verifyForm = document.getElementById('verify-form');
    const certInput = document.getElementById('cert-id-input');
    const searchBtn = document.getElementById('search-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');
    const scannerLine = document.getElementById('scanner-line');

    const emptyState = document.getElementById('empty-state');
    const successState = document.getElementById('success-state');
    const errorState = document.getElementById('error-state');

    // Success State Nodes
    const successNodeId = document.getElementById('success-node-id');
    const successRecipient = document.getElementById('success-recipient');
    const successCourse = document.getElementById('success-course');
    const successCertId = document.getElementById('success-cert-id');
    const successIssueDate = document.getElementById('success-issue-date');
    const successGrade = document.getElementById('success-grade');
    const errorCertIdNode = document.getElementById('error-cert-id');
    const copyLinkBtn = document.getElementById('copy-link-btn');

    async function executeVerification(certId) {
        if (!certId) return;
        
        // Sanitize certificate input
        const sanitizedId = certId.trim().toUpperCase();
        certInput.value = sanitizedId;

        // UI Scanning Animation Trigger
        btnText.style.display = 'none';
        btnSpinner.style.display = 'block';
        if (scannerLine) scannerLine.style.display = 'block';
        searchBtn.disabled = true;

        // Hide old states
        emptyState.style.display = 'none';
        successState.style.display = 'none';
        errorState.style.display = 'none';

        // Artificially delay a tiny bit to make the scanner aesthetic look active and robust!
        setTimeout(async () => {
            try {
                // Fetch Certificate from Supabase
                const { data: cert, error } = await supabase
                    .from('certificates')
                    .select('*')
                    .eq('id', sanitizedId)
                    .single();

                if (error || !cert) {
                    // Render Error Glitch state
                    errorCertIdNode.textContent = sanitizedId;
                    errorState.style.display = 'block';
                } else {
                    // Render Certificate Details Success State
                    const recipient = safeDecrypt(cert.recipient_name, secureSecretKey);
                    const course = safeDecrypt(cert.course_name, secureSecretKey);
                    const grade = safeDecrypt(cert.grade, secureSecretKey);

                    // Generate a nice digital mock transaction hash
                    const randomHash = 'SHA256://' + Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
                    successNodeId.textContent = randomHash;
                    
                    successRecipient.textContent = recipient;
                    successCourse.textContent = course;
                    successCertId.textContent = cert.id;
                    
                    // Format Date nicely
                    const dateObj = new Date(cert.issue_date);
                    const formattedDate = dateObj.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                    successIssueDate.textContent = formattedDate;

                    successGrade.textContent = grade ? `GRADE ${grade.toUpperCase()}` : 'VERIFIED';

                    // Generate QR Code dynamically using goqr / qrserver
                    const certQrImg = document.getElementById('cert-qr-code');
                    if (certQrImg) {
                        const validationUrl = `${window.location.origin}/validate.html?id=${cert.id}`;
                        certQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(validationUrl)}`;
                    }

                    successState.style.display = 'block';
                    setupCertCardTilt();

                    // If URL has print=true, auto trigger print dialog after QR code renders
                    const printParam = urlParams.get('print');
                    if (printParam === 'true') {
                        setTimeout(() => {
                            window.print();
                        }, 1000);
                    }

                    // Update dynamic window URL queries quietly without reloading
                    const currentURL = new URL(window.location.href);
                    currentURL.searchParams.set('id', sanitizedId);
                    window.history.pushState({}, '', currentURL);
                }
            } catch (err) {
                console.error('Cryptographic secure lookup encountered fatal error:', err);
                errorCertIdNode.textContent = sanitizedId;
                errorState.style.display = 'block';
            } finally {
                // Reset search buttons
                btnText.style.display = 'block';
                btnSpinner.style.display = 'none';
                if (scannerLine) scannerLine.style.display = 'none';
                searchBtn.disabled = false;
            }
        }, 1200); // 1.2s aesthetic scan delay
    }

    function setupCertCardTilt() {
        const certCard = document.querySelector('.cert-card');
        const hologram = document.querySelector('.hologram-shine');
        if (!certCard) return;

        certCard.addEventListener('mousemove', (e) => {
            const bounds = certCard.getBoundingClientRect();
            const x = e.clientX - bounds.left;
            const y = e.clientY - bounds.top;
            const centerX = bounds.width / 2;
            const centerY = bounds.height / 2;
            
            // Calculate 3D rotations (max 8 degrees for clean sleek aesthetic)
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            certCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
            certCard.style.setProperty('--spotlight-x', `${(x / bounds.width) * 100}%`);
            certCard.style.setProperty('--spotlight-y', `${(y / bounds.height) * 100}%`);
            
            if (hologram) {
                const shineX = (x / bounds.width) * 100;
                const shineY = (y / bounds.height) * 100;
                hologram.style.setProperty('--shine-x', `${shineX}%`);
                hologram.style.setProperty('--shine-y', `${shineY}%`);
                hologram.style.opacity = '1';
            }
        });

        certCard.addEventListener('mouseleave', () => {
            certCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            certCard.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            if (hologram) {
                hologram.style.opacity = '0';
                hologram.style.transition = 'opacity 0.5s ease';
            }
        });

        certCard.addEventListener('mouseenter', () => {
            certCard.style.transition = 'none';
            if (hologram) hologram.style.transition = 'none';
        });
    }

    if (verifyForm) {
        verifyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            executeVerification(certInput.value);
        });
    }


    // 6. Copy Certificate Link Utility
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
            const currentURL = window.location.href;
            navigator.clipboard.writeText(currentURL).then(() => {
                const originalText = copyLinkBtn.innerHTML;
                copyLinkBtn.innerHTML = '<span>Copied ✓</span>';
                copyLinkBtn.style.borderColor = '#10b981';
                copyLinkBtn.style.color = '#10b981';
                
                setTimeout(() => {
                    copyLinkBtn.innerHTML = originalText;
                    copyLinkBtn.style.borderColor = '';
                    copyLinkBtn.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Could not copy link:', err);
            });
        });
    }
});
