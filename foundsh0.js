// ==========================================
//  CRACOE - SECURE ADMINISTRATIVE INTERFACE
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
function safeEncrypt(plaintext, key) {
    if (!plaintext) return '';
    try {
        return CryptoJS.AES.encrypt(plaintext, key).toString();
    } catch (e) {
        console.error('Encryption failed:', e);
        return plaintext;
    }
}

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

    // 2. Editorial Menu Dropdown Actions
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

    // 3. Secure Passcode Authorization Gate Logic
    const authGate = document.getElementById('auth-gate-overlay');
    const authForm = document.getElementById('auth-form');
    const authInput = document.getElementById('auth-key-input');
    const authError = document.getElementById('auth-error');

    function checkAuthSession() {
        const activeSession = sessionStorage.getItem('cracoe_admin_session');
        if (activeSession === 'true') {
            // Check if this was a page reload. If not (e.g. back/forward navigation or direct typing), clear session and force login!
            const navEntries = performance.getEntriesByType('navigation');
            const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';
            
            if (!isReload) {
                sessionStorage.removeItem('cracoe_admin_session');
                if (authGate) {
                    authGate.style.display = 'flex';
                    authGate.style.opacity = '1';
                }
                return;
            }

            if (authGate) authGate.style.display = 'none';
            initializeDashboard();
        }
    }

    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const typedKey = authInput.value.trim();

            if (typedKey === 'foundsh4506') {
                sessionStorage.setItem('cracoe_admin_session', 'true');
                if (authError) authError.classList.add('hidden');
                
                // Fade out passcode gate overlay
                if (authGate) {
                    authGate.style.opacity = '0';
                    setTimeout(() => {
                        authGate.style.display = 'none';
                    }, 500);
                }
                showToast('Authorized ✓', 'Secure administrative dashboard session initialized.');
                initializeDashboard();
            } else {
                if (authError) {
                    authError.classList.remove('hidden');
                    // Shake effect
                    authError.style.animation = 'none';
                    setTimeout(() => {
                        authError.style.animation = 'shake 0.3s ease';
                    }, 10);
                }
                authInput.value = '';
            }
        });
    }

    // 4. Tab Switches Controls
    const tabCertBtn = document.getElementById('tab-cert-btn');
    const tabJobsBtn = document.getElementById('tab-jobs-btn');
    const tabRegsBtn = document.getElementById('tab-regs-btn');
    const tabCertPanel = document.getElementById('tab-cert-panel');
    const tabJobsPanel = document.getElementById('tab-jobs-panel');
    const tabRegsPanel = document.getElementById('tab-regs-panel');

    if (tabCertBtn && tabJobsBtn && tabRegsBtn && tabCertPanel && tabJobsPanel && tabRegsPanel) {
        tabCertBtn.addEventListener('click', () => {
            tabCertBtn.classList.add('active');
            tabJobsBtn.classList.remove('active');
            tabRegsBtn.classList.remove('active');
            tabCertPanel.style.display = 'block';
            tabJobsPanel.style.display = 'none';
            tabRegsPanel.style.display = 'none';
        });

        tabJobsBtn.addEventListener('click', () => {
            tabJobsBtn.classList.add('active');
            tabCertBtn.classList.remove('active');
            tabRegsBtn.classList.remove('active');
            tabCertPanel.style.display = 'none';
            tabJobsPanel.style.display = 'block';
            tabRegsPanel.style.display = 'none';
        });

        tabRegsBtn.addEventListener('click', () => {
            tabRegsBtn.classList.add('active');
            tabCertBtn.classList.remove('active');
            tabJobsBtn.classList.remove('active');
            tabCertPanel.style.display = 'none';
            tabJobsPanel.style.display = 'none';
            tabRegsPanel.style.display = 'block';
            syncRegistrations();
        });
    }

    // 5. Database Registers Sync (Certificates & Jobs & Registrations)
    const certsTableBody = document.getElementById('certs-table-body');
    const jobsTableBody = document.getElementById('jobs-table-body');
    const regsTableBody = document.getElementById('regs-table-body');

    // Forms
    const addCertForm = document.getElementById('add-cert-form');
    const addJobForm = document.getElementById('add-job-form');

    function initializeDashboard() {
        syncCertificates();
        syncJobs();
        syncRegistrations();
    }

    // --- CERTIFICATES REGISTRAR HANDLERS ---
    async function syncCertificates() {
        if (!certsTableBody) return;
        
        try {
            const { data: certs, error } = await supabase
                .from('certificates')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (!certs || certs.length === 0) {
                certsTableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center font-mono text-xs text-gray-500 py-6">// Registry is empty. Publish certificate above.</td>
                    </tr>
                `;
                return;
            }

            certsTableBody.innerHTML = certs.map(cert => {
                const recipient = safeDecrypt(cert.recipient_name, secureSecretKey);
                const course = safeDecrypt(cert.course_name, secureSecretKey);
                const grade = safeDecrypt(cert.grade, secureSecretKey);
                const regDate = new Date(cert.created_at).toLocaleDateString();
                return `
                    <tr>
                        <td class="font-mono text-blue-400 font-bold">${cert.id}</td>
                        <td>${recipient}</td>
                        <td class="text-gray-300">${course}</td>
                        <td><span class="font-mono px-2 py-0.5 border border-emerald-500/20 bg-emerald-500/5 rounded text-emerald-400 text-xs font-semibold">${grade}</span></td>
                        <td class="font-mono text-gray-500">${regDate}</td>
                        <td style="text-align:center;" class="space-x-1.5">
                            <button class="px-2.5 py-1 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 rounded text-[10px] font-mono uppercase tracking-wider cursor-pointer copy-cert-btn active:scale-95 transition-all inline-block" data-id="${cert.id}">
                                Copy Link
                            </button>
                            <button class="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-mono uppercase tracking-wider cursor-pointer print-cert-btn active:scale-95 transition-all inline-block" data-id="${cert.id}">
                                Print
                            </button>
                            <button class="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded text-[10px] font-mono uppercase tracking-wider cursor-pointer delete-cert-btn active:scale-95 transition-all inline-block" data-id="${cert.id}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            // Attach dynamic copy listeners
            document.querySelectorAll('.copy-cert-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const certId = this.getAttribute('data-id');
                    const validationUrl = `${window.location.origin}/careers.html?id=${certId}`;
                    
                    navigator.clipboard.writeText(validationUrl).then(() => {
                        const originalText = this.textContent;
                        this.textContent = 'Copied ✓';
                        this.style.borderColor = '#10b981';
                        this.style.color = '#10b981';
                        
                        showToast('Link Copied ✓', `Verification link for ${certId} copied to clipboard.`);
                        
                        setTimeout(() => {
                            this.textContent = originalText;
                            this.style.borderColor = '';
                            this.style.color = '';
                        }, 2000);
                    }).catch(err => {
                        console.error('Failed to copy verification URL:', err);
                        showToast('Copy Failed', 'Failed to write link to clipboard.', true);
                    });
                });
            });

            // Attach dynamic print listeners
            document.querySelectorAll('.print-cert-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const certId = this.getAttribute('data-id');
                    const printUrl = `${window.location.origin}/careers.html?id=${certId}&print=true`;
                    window.open(printUrl, '_blank');
                });
            });

            // Attach dynamic delete listeners
            document.querySelectorAll('.delete-cert-btn').forEach(btn => {
                btn.addEventListener('click', async function() {
                    const certId = this.getAttribute('data-id');
                    if (confirm(`Decrypt & Delete Certificate ID: ${certId}?`)) {
                        await executeDeleteCertificate(certId);
                    }
                });
            });

        } catch (err) {
            console.error(err);
            certsTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-red-500 font-mono text-xs py-6">// Ledger sync transaction rejected. Check RLS policies.</td>
                </tr>
            `;
        }
    }

    async function executeDeleteCertificate(certId) {
        try {
            const { error } = await supabase
                .from('certificates')
                .delete()
                .eq('id', certId);

            if (error) throw error;

            showToast('Registry Synced', `Certificate ${certId} removed successfully.`);
            syncCertificates();
        } catch (err) {
            console.error(err);
            showToast('Action Failed', 'Authorization denied. Verify database configuration.', true);
        }
    }

    if (addCertForm) {
        addCertForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = addCertForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            const id = document.getElementById('cert-id').value.trim().toUpperCase();
            const recipient = document.getElementById('cert-recipient').value.trim();
            const course = document.getElementById('cert-course').value.trim();
            const grade = document.getElementById('cert-grade').value;

            // Generate today's date formatted as YYYY-MM-DD
            const today = new Date().toISOString().split('T')[0];

            submitBtn.innerHTML = 'Publishing...';
            submitBtn.disabled = true;

            const encryptedRecipient = safeEncrypt(recipient, secureSecretKey);
            const encryptedCourse = safeEncrypt(course, secureSecretKey);
            const encryptedGrade = safeEncrypt(grade, secureSecretKey);

            try {
                const { error } = await supabase
                    .from('certificates')
                    .insert([{
                        id: id,
                        recipient_name: encryptedRecipient,
                        course_name: encryptedCourse,
                        issue_date: today,
                        grade: encryptedGrade
                    }]);

                if (error) throw error;

                showToast('Published ✓', `Secure Certificate ${id} registered successfully.`);
                addCertForm.reset();
                syncCertificates();
            } catch (err) {
                console.error(err);
                showToast('Publish Failed', 'Serial ID might already exist or authorization rejected.', true);
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // --- JOB LEDGER HANDLERS ---
    async function syncJobs() {
        if (!jobsTableBody) return;

        try {
            const { data: jobs, error } = await supabase
                .from('jobs')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (!jobs || jobs.length === 0) {
                jobsTableBody.innerHTML = `
                    <tr>
                        <td colspan="6" class="text-center font-mono text-xs text-gray-500 py-6">// Job registry is empty. Publish openings above.</td>
                    </tr>
                `;
                return;
            }

            jobsTableBody.innerHTML = jobs.map(job => {
                const postDate = new Date(job.created_at).toLocaleDateString();
                return `
                    <tr>
                        <td class="font-semibold text-white">${job.title}</td>
                        <td class="font-mono text-xs text-blue-400">${job.department}</td>
                        <td>📍 ${job.location}</td>
                        <td><span class="font-mono text-xs px-2 py-0.5 border border-white/10 bg-white/5 rounded text-gray-300 uppercase">${job.type}</span></td>
                        <td class="font-mono text-gray-500">${postDate}</td>
                        <td style="text-align:center;">
                            <button class="trash-btn delete-job-btn cursor-pointer" data-id="${job.id}" data-title="${job.title}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            // Attach dynamic delete listeners
            document.querySelectorAll('.delete-job-btn').forEach(btn => {
                btn.addEventListener('click', async function() {
                    const id = this.getAttribute('data-id');
                    const title = this.getAttribute('data-title');
                    if (confirm(`Remove position opening: ${title}?`)) {
                        await executeDeleteJob(id, title);
                    }
                });
            });

        } catch (err) {
            console.error(err);
            jobsTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center text-red-500 font-mono text-xs py-6">// Job sync transaction rejected. Check database policies.</td>
                </tr>
            `;
        }
    }

    async function executeDeleteJob(jobId, jobTitle) {
        try {
            const { error } = await supabase
                .from('jobs')
                .delete()
                .eq('id', jobId);

            if (error) throw error;

            showToast('Role Removed', `Position '${jobTitle}' removed successfully.`);
            syncJobs();
        } catch (err) {
            console.error(err);
            showToast('Action Failed', 'Failed to delete role position opening.', true);
        }
    }

    if (addJobForm) {
        addJobForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = addJobForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            const title = document.getElementById('job-title').value.trim();
            const dept = document.getElementById('job-department').value;
            const location = document.getElementById('job-location').value.trim();
            const type = document.getElementById('job-type').value;
            const desc = document.getElementById('job-description').value.trim();
            const reqs = document.getElementById('job-requirements').value.trim();

            submitBtn.innerHTML = 'Publishing...';
            submitBtn.disabled = true;

            try {
                const { error } = await supabase
                    .from('jobs')
                    .insert([{
                        title: title,
                        department: dept,
                        location: location,
                        type: type,
                        description: desc,
                        requirements: reqs
                    }]);

                if (error) throw error;

                showToast('Published ✓', `Position '${title}' is now live on Careers page.`);
                addJobForm.reset();
                syncJobs();
            } catch (err) {
                console.error(err);
                showToast('Publish Failed', 'Database transaction rejected.', true);
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // --- REGISTRATIONS LEDGER HANDLERS ---
    let registrationsList = [];

    async function syncRegistrations() {
        if (!regsTableBody) return;

        try {
            const { data: regs, error } = await supabase
                .from('job_applications')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            registrationsList = regs || [];

            if (!regs || regs.length === 0) {
                regsTableBody.innerHTML = `
                    <tr>
                        <td colspan="9" class="text-center font-mono text-xs text-gray-500 py-6">// Registration registry is empty. Waiting for applicant transmission...</td>
                    </tr>
                `;
                return;
            }

            regsTableBody.innerHTML = regs.map(reg => {
                const regDate = new Date(reg.created_at).toLocaleDateString();
                const resumeLink = reg.resume_url
                    ? `<a href="${reg.resume_url}" target="_blank" class="text-blue-400 hover:text-blue-300 underline font-mono text-xs">Open Link ↗</a>`
                    : '<span class="text-gray-600 font-mono text-xs">Not Provided</span>';

                return `
                    <tr>
                        <td class="font-semibold text-white">${reg.candidate_name}</td>
                        <td class="font-mono text-xs text-blue-400">${reg.job_title}</td>
                        <td><a href="mailto:${reg.candidate_email}" class="text-gray-300 hover:text-white underline">${reg.candidate_email}</a></td>
                        <td class="font-mono text-xs text-gray-300">${reg.phone_number}</td>
                        <td class="text-gray-300">${reg.college}</td>
                        <td class="text-gray-300">${reg.department}</td>
                        <td>${resumeLink}</td>
                        <td class="font-mono text-gray-500">${regDate}</td>
                        <td style="text-align:center;">
                            <button class="trash-btn delete-reg-btn cursor-pointer" data-id="${reg.id}" data-name="${reg.candidate_name}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            // Attach dynamic delete listeners
            document.querySelectorAll('.delete-reg-btn').forEach(btn => {
                btn.addEventListener('click', async function() {
                    const id = this.getAttribute('data-id');
                    const name = this.getAttribute('data-name');
                    if (confirm(`Remove registration for candidate: ${name}?`)) {
                        await executeDeleteRegistration(id, name);
                    }
                });
            });

        } catch (err) {
            console.error(err);
            regsTableBody.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center text-red-500 font-mono text-xs py-6">// Registration sync transaction rejected. Check database policies.</td>
                </tr>
            `;
        }
    }

    async function executeDeleteRegistration(id, candidateName) {
        try {
            const { error } = await supabase
                .from('job_applications')
                .delete()
                .eq('id', id);

            if (error) throw error;

            showToast('Registration Removed', `Registration for '${candidateName}' removed successfully.`);
            syncRegistrations();
        } catch (err) {
            console.error(err);
            showToast('Action Failed', 'Failed to delete applicant registration.', true);
        }
    }

    // 6. HUD Toast Notification System
    const toast = document.getElementById('admin-toast');
    const toastTitle = document.getElementById('toast-title');
    const toastMessage = document.getElementById('toast-message');

    function showToast(title, message, isError = false) {
        if (!toast) return;

        toastTitle.textContent = title;
        toastMessage.textContent = message;

        if (isError) {
            toast.style.borderColor = '#ef4444';
            toast.style.boxShadow = '0 10px 40px rgba(239, 68, 68, 0.15)';
            toast.querySelector('span').textContent = '⚠️';
            toast.querySelector('span').style.color = '#ef4444';
        } else {
            toast.style.borderColor = '#3b82f6';
            toast.style.boxShadow = '0 10px 40px rgba(59, 130, 246, 0.15)';
            toast.querySelector('span').textContent = '⚡';
            toast.querySelector('span').style.color = '#3b82f6';
        }

        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 4000);
    }

    // Logout Button Trigger Actions
    const adminLogoutBtn = document.getElementById('admin-logout-btn');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', () => {
            if (confirm('Decrypt & End secure admin control center session?')) {
                sessionStorage.removeItem('cracoe_admin_session');
                showToast('Logged Out', 'Staff dashboard session ended successfully.');
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
        });
    }

    // Trigger session audit check
    checkAuthSession();
});
