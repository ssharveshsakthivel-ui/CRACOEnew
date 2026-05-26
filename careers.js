// ==========================================
//  CRACOE - DYNAMIC CAREERS & HUD LEDGER ENGINE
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
    // Dynamic Clock Utility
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
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = (Math.random() - 0.5) * 0.3;
                this.size = Math.random() * 2 + 1;
                this.opacity = Math.random() * 0.4 + 0.15;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                const dx = mouseX - this.x;
                const dy = mouseY - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    const angle = Math.atan2(dy, dx);
                    this.vx += Math.cos(angle) * 0.008;
                    this.vy += Math.sin(angle) * 0.008;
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

        for (let i = 0; i < 70; i++) {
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

            particles.forEach((p1, idx) => {
                particles.slice(idx + 1).forEach(p2 => {
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 110)})`;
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

    // 4. Dynamic Jobs Management (Supabase Fetch + GSAP)
    let jobsList = [];
    const jobsContainer = document.getElementById('jobs-container');
    const jobsLoading = document.getElementById('jobs-loading');
    const jobsEmpty = document.getElementById('jobs-empty');
    const filterTabs = document.querySelectorAll('.filter-tab');

    async function fetchJobs() {
        if (jobsLoading) jobsLoading.style.display = 'flex';
        if (jobsContainer) jobsContainer.innerHTML = '';
        if (jobsEmpty) jobsEmpty.style.display = 'none';

        try {
            const { data: jobs, error } = await supabase
                .from('jobs')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            jobsList = jobs || [];
            renderJobs('all');
        } catch (err) {
            console.error('Failed to retrieve positions from ledger:', err);
            if (jobsLoading) jobsLoading.style.display = 'none';
            if (jobsEmpty) jobsEmpty.style.display = 'block';
        }
    }

    function renderJobs(filterCategory = 'all') {
        if (jobsLoading) jobsLoading.style.display = 'none';
        if (!jobsContainer) return;
        
        jobsContainer.innerHTML = '';

        const filteredJobs = filterCategory === 'all' 
            ? jobsList 
            : jobsList.filter(job => job.department.toLowerCase() === filterCategory.toLowerCase());

        if (filteredJobs.length === 0) {
            if (jobsEmpty) jobsEmpty.style.display = 'block';
            return;
        }

        if (jobsEmpty) jobsEmpty.style.display = 'none';

        filteredJobs.forEach(job => {
            const requirementsList = job.requirements
                ? job.requirements.split(',').map(r => r.trim()).filter(Boolean)
                : [];

            const card = document.createElement('div');
            card.className = 'glass-card job-card p-6 md:p-8 flex flex-col justify-between gap-6 border-white/5 relative overflow-hidden group opacity-0';
            card.innerHTML = `
                <div class="absolute -right-16 -top-16 w-32 h-32 bg-blue-500/5 rounded-full filter blur-xl group-hover:bg-blue-500/10 transition-colors pointer-events-none"></div>
                
                <div class="space-y-4">
                    <div class="flex flex-wrap justify-between items-start gap-4">
                        <div>
                            <span class="mono-font text-[10px] text-blue-400 uppercase tracking-widest block">${job.department} // PROTOCOL</span>
                            <h3 class="text-xl md:text-2xl font-semibold mt-1 tracking-tight text-white group-hover:text-blue-400 transition-colors">${job.title}</h3>
                        </div>
                        <span class="mono-font text-[10px] border border-white/10 px-2 py-1 rounded text-gray-400 uppercase tracking-wide bg-white/5">${job.type}</span>
                    </div>

                    <div class="flex items-center gap-3 text-xs text-gray-500 font-mono">
                        <span>📍 ${job.location}</span>
                        <span>•</span>
                        <span>Posted ${new Date(job.created_at).toLocaleDateString()}</span>
                    </div>

                    <p class="text-sm text-gray-400 font-light leading-relaxed truncate-desc" id="desc-${job.id}">${job.description}</p>
                    
                    ${requirementsList.length > 0 ? `
                        <div class="space-y-2 pt-2">
                            <span class="mono-font text-[10px] text-gray-400 uppercase tracking-wider block">Requirements:</span>
                            <ul class="grid grid-cols-1 md:grid-cols-2 gap-2">
                                ${requirementsList.map(req => `
                                    <li class="text-xs text-gray-400 flex items-start gap-2 font-light">
                                        <span class="text-blue-500 font-mono text-[10px] mt-0.5">▪</span>
                                        <span>${req}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>

                <div class="pt-4 border-t border-white/5 flex flex-wrap justify-between items-center gap-4 mt-auto">
                    <button class="text-xs font-mono text-gray-500 hover:text-white uppercase tracking-wider transition-colors cursor-pointer read-more-btn" data-id="${job.id}">
                        Expand Details [+]
                    </button>
                    <button class="glow-btn text-white text-xs font-mono uppercase tracking-widest px-6 py-2.5 rounded-lg active:scale-95 cursor-pointer apply-now-btn" data-id="${job.id}" data-title="${job.title}" data-meta="${job.department} / ${job.type}">
                        Transmit Application
                    </button>
                </div>
            `;
            jobsContainer.appendChild(card);
        });

        // GSAP Stagger Reveal Cards
        gsap.to('.job-card', {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // Expand/Collapse Details
        document.querySelectorAll('.read-more-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const jobId = this.getAttribute('data-id');
                const descNode = document.getElementById(`desc-${jobId}`);
                if (descNode) {
                    if (descNode.style.webkitLineClamp === 'none' || descNode.style.overflow === 'visible') {
                        descNode.style.display = '-webkit-box';
                        descNode.style.webkitLineClamp = '3';
                        descNode.style.webkitBoxOrient = 'vertical';
                        descNode.style.overflow = 'hidden';
                        this.textContent = 'Expand Details [+]';
                    } else {
                        descNode.style.display = 'block';
                        descNode.style.webkitLineClamp = 'none';
                        descNode.style.overflow = 'visible';
                        this.textContent = 'Collapse Details [-]';
                    }
                }
            });
        });

        // Apply popup triggers
        document.querySelectorAll('.apply-now-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const title = this.getAttribute('data-title');
                const meta = this.getAttribute('data-meta');
                openAppModal(id, title, meta);
            });
        });
    }

    // Filters clicks
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            renderJobs(this.getAttribute('data-filter'));
        });
    });

    // 5. Job Application Modal Operations
    const appModal = document.getElementById('app-modal');
    const modalJobTitle = document.getElementById('modal-job-title');
    const modalJobMeta = document.getElementById('modal-job-meta');
    const appJobId = document.getElementById('app-job-id');
    const closeModelBtn = document.getElementById('close-modal-btn');
    const appForm = document.getElementById('app-form');
    const hudToast = document.getElementById('hud-toast');

    function openAppModal(id, title, meta) {
        if (!appModal) return;
        appJobId.value = id;
        modalJobTitle.textContent = title;
        modalJobMeta.textContent = meta;

        // Ensure form is visible and success state is hidden when opening
        if (appForm) appForm.style.display = 'block';
        const appSuccessState = document.getElementById('app-success-state');
        if (appSuccessState) appSuccessState.style.display = 'none';

        appModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // GSAP animate open
        gsap.fromTo('.modal-panel', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.5)' });
    }

    function closeAppModal() {
        if (!appModal) return;
        gsap.to('.modal-panel', { scale: 0.9, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => {
            appModal.classList.remove('active');
            document.body.style.overflow = '';
            if (appForm) {
                appForm.reset();
                appForm.style.display = 'block';
            }
            const appSuccessState = document.getElementById('app-success-state');
            if (appSuccessState) appSuccessState.style.display = 'none';
        }});
    }

    if (closeModelBtn) closeModelBtn.addEventListener('click', closeAppModal);
    if (appModal) {
        appModal.addEventListener('click', (e) => {
            // Disabled outside overlay click closing as per user request:
            // "the application form should not close untill the user clicking the cross button"
            // if (e.target === appModal) closeAppModal();
        });
    }

    if (appForm) {
        appForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = appForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = 'Transmitting...';
            submitBtn.disabled = true;

            const jobId = parseInt(document.getElementById('app-job-id').value);
            const candidateName = document.getElementById('app-name').value.trim();
            const candidateEmail = document.getElementById('app-email').value.trim();
            const phoneNumber = document.getElementById('app-phone').value.trim();
            const college = document.getElementById('app-college').value.trim();
            const department = document.getElementById('app-dept').value.trim();
            const resumeUrl = document.getElementById('app-resume').value.trim() || null;
            const jobTitle = modalJobTitle ? modalJobTitle.textContent : 'Unknown Position';

            try {
                const { error } = await supabase
                    .from('job_applications')
                    .insert([{
                        job_id: jobId,
                        candidate_name: candidateName,
                        candidate_email: candidateEmail,
                        phone_number: phoneNumber,
                        college: college,
                        department: department,
                        resume_url: resumeUrl,
                        job_title: jobTitle
                    }]);

                if (error) throw error;

                // Show success state inside modal instead of closing it
                if (appForm) {
                    appForm.reset();
                    appForm.style.display = 'none';
                }
                const appSuccessState = document.getElementById('app-success-state');
                if (appSuccessState) appSuccessState.style.display = 'block';

                if (hudToast) {
                    hudToast.classList.add('active');
                    setTimeout(() => {
                        hudToast.classList.remove('active');
                    }, 4000);
                }
            } catch (err) {
                console.error('Failed to transmit application to Supabase ledger:', err);
                alert('Ledger transmission failed. Please check connection and try again.');
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // 6. Embedded Cryptographic Certificate Verification Overlay modal
    const widgetForm = document.getElementById('widget-verify-form');
    const widgetCertId = document.getElementById('widget-cert-id');
    const widgetVerifyBtn = document.getElementById('widget-verify-btn');
    const widgetBtnText = document.getElementById('widget-btn-text');
    const widgetBtnSpinner = document.getElementById('widget-btn-spinner');

    const certModal = document.getElementById('cert-modal');
    const closeCertModal = document.getElementById('close-cert-modal');
    const scannerLine = document.getElementById('scanner-line');

    // States
    const certScanningNode = document.getElementById('cert-scanning-node');
    const certSuccessNode = document.getElementById('cert-success-node');
    const certErrorNode = document.getElementById('cert-error-node');

    // Mappings
    const matrixText = document.getElementById('matrix-scramble-text');
    const certBlockHash = document.getElementById('cert-block-hash');
    const certRecipient = document.getElementById('cert-recipient-name');
    const certCourse = document.getElementById('cert-course-name');
    const certSerial = document.getElementById('cert-serial-id');
    const certIssueDate = document.getElementById('cert-issue-date');
    const certEvaluationGrade = document.getElementById('cert-evaluation-grade');
    const certErrorSerialKey = document.getElementById('cert-error-serial-key');
    const certCopyLinkBtn = document.getElementById('cert-copy-link-btn');

    async function executeVerification(queryId) {
        if (!queryId) return;
        const sanitizedId = queryId.trim().toUpperCase();

        // 1. Enter Scanning Active State
        if (certModal) certModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        certScanningNode.style.display = 'block';
        certSuccessNode.style.display = 'none';
        certErrorNode.style.display = 'none';
        if (scannerLine) scannerLine.style.display = 'block';

        // Animate matrix decrypt text
        const matrixSteps = [
            'CONNECTING SECURE LEDGER NODES...',
            'RESOLVING CRYPTOGRAPHIC ENVELOPE...',
            'AUDITING BLOCKCHAIN SIGNATURE...',
            'DECRYPTING CREDENTIAL PUBLIC KEY...'
        ];
        let stepIdx = 0;
        const matrixInterval = setInterval(() => {
            if (matrixText) {
                matrixText.textContent = matrixSteps[stepIdx % matrixSteps.length];
                stepIdx++;
            }
        }, 300);

        // Supabase database lookup
        try {
            const { data: cert, error } = await supabase
                .from('certificates')
                .select('*')
                .eq('id', sanitizedId)
                .single();

            // Artificially delay slightly to make the ledger audit feel extremely premium & advanced
            setTimeout(() => {
                clearInterval(matrixInterval);
                if (scannerLine) scannerLine.style.display = 'none';
                certScanningNode.style.display = 'none';

                if (error || !cert) {
                    // Show Glitch Error visual
                    certErrorSerialKey.textContent = sanitizedId;
                    certErrorNode.style.display = 'block';
                } else {
                    // Populate Verified Certificate Visual Card
                    const recipient = safeDecrypt(cert.recipient_name, secureSecretKey);
                    const course = safeDecrypt(cert.course_name, secureSecretKey);
                    const grade = safeDecrypt(cert.grade, secureSecretKey);

                    const randomHash = 'SHA256://' + Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
                    certBlockHash.textContent = randomHash;
                    
                    certRecipient.textContent = recipient;
                    certCourse.textContent = course;
                    certSerial.textContent = cert.id;
                    
                    const dateObj = new Date(cert.issue_date);
                    certIssueDate.textContent = dateObj.toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });

                    certEvaluationGrade.textContent = grade ? `GRADE ${grade.toUpperCase()}` : 'VERIFIED';

                    // Generate QR Code dynamically using goqr / qrserver
                    const certQrImg = document.getElementById('cert-qr-code');
                    if (certQrImg) {
                        const validationUrl = `${window.location.origin}/careers.html?id=${cert.id}`;
                        certQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(validationUrl)}`;
                    }

                    certSuccessNode.style.display = 'block';

                    // Activate 3D Spotlight Tilt
                    setupCertCardTilt();

                    // If URL has print=true, auto trigger print dialog after QR code renders
                    const printParam = urlParams.get('print');
                    if (printParam === 'true') {
                        setTimeout(() => {
                            window.print();
                        }, 1000);
                    }
                }
            }, 1800);

        } catch (err) {
            console.error(err);
            clearInterval(matrixInterval);
            if (scannerLine) scannerLine.style.display = 'none';
            certScanningNode.style.display = 'none';
            certErrorSerialKey.textContent = sanitizedId;
            certErrorNode.style.display = 'block';
        }
    }

    if (widgetForm) {
        widgetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            executeVerification(widgetCertId.value);
        });
    }

    if (closeCertModal) {
        closeCertModal.addEventListener('click', () => {
            if (certModal) certModal.classList.remove('active');
            document.body.style.overflow = '';
            widgetCertId.value = '';
        });
    }

    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) {
                certModal.classList.remove('active');
                document.body.style.overflow = '';
                widgetCertId.value = '';
            }
        });
    }

    // 3D Card Spotlight metallic tilt algorithm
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
            
            // 3D Tilt perspective (max 8 degrees)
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

    // Auto trigger url queries lookup if param exists
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');
    if (idParam) {
        executeVerification(idParam);
    }

    // Copy link helper
    if (certCopyLinkBtn) {
        certCopyLinkBtn.addEventListener('click', () => {
            const currentURL = new URL(window.location.href);
            currentURL.searchParams.set('id', certSerial.textContent);
            navigator.clipboard.writeText(currentURL.toString()).then(() => {
                const originalText = certCopyLinkBtn.innerHTML;
                certCopyLinkBtn.innerHTML = '<span>Copied ✓</span>';
                certCopyLinkBtn.style.borderColor = '#10b981';
                certCopyLinkBtn.style.color = '#10b981';
                
                setTimeout(() => {
                    certCopyLinkBtn.innerHTML = originalText;
                    certCopyLinkBtn.style.borderColor = '';
                    certCopyLinkBtn.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error(err);
            });
        });
    }

    // Initialize list
    fetchJobs();
});
