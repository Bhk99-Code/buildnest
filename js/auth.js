// ========================================
// BuildNest — Authentication
// ========================================

const Auth = {
    init() {
        this.bindEvents();
    },

    bindEvents() {
        // Tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('#login-view .tab-content').forEach(c => c.classList.remove('active'));
                tab.classList.add('active');
                document.getElementById(tab.dataset.tab + '-login').classList.add('active');
            });
        });

        // Show register
        document.getElementById('show-register')?.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('login-view').style.display = 'none';
            document.getElementById('register-view').style.display = 'block';
        });

        // Show login
        document.getElementById('show-login')?.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('register-view').style.display = 'none';
            document.getElementById('login-view').style.display = 'block';
        });

        // Send OTP
        document.getElementById('send-otp-btn')?.addEventListener('click', () => {
            document.getElementById('otp-fields').style.display = 'block';
            document.getElementById('send-otp-btn').textContent = 'Resend';
            // Auto-focus first OTP box
            document.querySelector('.otp-box')?.focus();
        });

        // OTP box auto-advance
        document.querySelectorAll('.otp-box').forEach((box, i, boxes) => {
            box.addEventListener('input', () => {
                if (box.value && i < boxes.length - 1) boxes[i + 1].focus();
            });
            box.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !box.value && i > 0) boxes[i - 1].focus();
            });
        });

        // Registration steps
        let currentStep = 1;
        document.getElementById('reg-next')?.addEventListener('click', () => {
            if (currentStep < 3) {
                document.querySelector(`#reg-step-${currentStep}`).classList.remove('active');
                document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
                document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('done');
                currentStep++;
                document.querySelector(`#reg-step-${currentStep}`).classList.add('active');
                document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
                document.getElementById('reg-prev').style.display = '';
                if (currentStep === 3) document.getElementById('reg-next').textContent = 'Complete';
            } else {
                // Complete registration - log in
                const role = document.querySelector('input[name="role"]:checked')?.value || 'client';
                this.login(role);
            }
        });

        document.getElementById('reg-prev')?.addEventListener('click', () => {
            if (currentStep > 1) {
                document.querySelector(`#reg-step-${currentStep}`).classList.remove('active');
                document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
                currentStep--;
                document.querySelector(`#reg-step-${currentStep}`).classList.add('active');
                document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
                document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('done');
                if (currentStep === 1) document.getElementById('reg-prev').style.display = 'none';
                document.getElementById('reg-next').textContent = 'Next';
            }
        });

        // Login form
        document.getElementById('login-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            // Demo: allow login with any credentials, auto-detect role from email
            const email = document.getElementById('login-email')?.value || '';
            let role = 'client';
            if (email.includes('contractor') || email.includes('amit')) role = 'contractor';
            else if (email.includes('vendor') || email.includes('priya')) role = 'vendor';
            else if (email.includes('architect') || email.includes('vikram')) role = 'architect';
            else if (email.includes('supervisor') || email.includes('suresh')) role = 'supervisor';
            else if (email.includes('admin')) role = 'admin';
            this.login(role);
        });

        // Logout
        document.getElementById('logout-btn')?.addEventListener('click', () => {
            this.logout();
        });
    },

    login(role) {
        MOCK.currentUser = MOCK.users[role] || MOCK.users.client;
        
        // Update user card
        document.querySelector('.user-name').textContent = MOCK.currentUser.name;
        document.querySelector('.user-role').textContent = MOCK.currentUser.role.charAt(0).toUpperCase() + MOCK.currentUser.role.slice(1);
        document.querySelector('.user-avatar').textContent = MOCK.currentUser.avatar;

        // Switch screens
        document.getElementById('auth-screen').style.display = 'none';
        document.getElementById('app-shell').style.display = 'flex';

        // Init router
        Router.init();
    },

    logout() {
        MOCK.currentUser = null;
        document.getElementById('app-shell').style.display = 'none';
        document.getElementById('auth-screen').style.display = 'flex';
    }
};
