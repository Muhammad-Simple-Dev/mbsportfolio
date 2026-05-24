        const openSidebarBtn = document.getElementById('open-sidebar-btn');
        const closeSidebarBtn = document.getElementById('close-sidebar-btn');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const sidebarLinks = document.querySelectorAll('.sidebar-link');

        function openSidebar() {
            sidebarOverlay.classList.add('active');
            sidebar.classList.add('active');
            document.body.classList.add('overflow-hidden');
        }

        function closeSidebar() {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.classList.remove('overflow-hidden');
        }

        openSidebarBtn.addEventListener('click', openSidebar);
        closeSidebarBtn.addEventListener('click', closeSidebar);
        sidebarOverlay.addEventListener('click', closeSidebar);

        sidebarLinks.forEach(link => {
            link.addEventListener('click', closeSidebar);
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && sidebar.classList.contains('active')) {
                closeSidebar();
            }
        });

        let touchStartX = 0;
        let touchEndX = 0;
        sidebar.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        sidebar.addEventListener('touchend', (e) => { 
            touchEndX = e.changedTouches[0].screenX;
            if (touchEndX - touchStartX > 50) closeSidebar();
        }, { passive: true });


        function switchTab(event, targetId) {
            const tabs = document.querySelectorAll('.tab-btn');
            tabs.forEach(tab => tab.classList.remove('active'));
            
            event.currentTarget.classList.add('active');
            
            const panels = document.querySelectorAll('.tab-panel');
            panels.forEach(panel => panel.classList.remove('active'));
            
            document.getElementById(targetId).classList.add('active');
        }

        function copyToClipboard(textToCopy, label) {
            const tempTextArea = document.createElement("textarea");
            tempTextArea.value = textToCopy;
            
            tempTextArea.style.position = "fixed";
            tempTextArea.style.left = "-9999px";
            tempTextArea.style.top = "0";
            
            document.body.appendChild(tempTextArea);
            tempTextArea.focus();
            tempTextArea.select();
            
            try {
                const successful = document.execCommand('copy');
                if (successful) {
                    showToast(`${label} copied!`);
                }
            } catch (err) {
                console.error('Failed to copy', err);
            }
            
            document.body.removeChild(tempTextArea);
        }

        function showToast(message) {
            const toast = document.getElementById('toast-notif');
            const toastText = document.getElementById('toast-text');
            
            toastText.innerText = message;
            toast.classList.add('show');

            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        const typingElement = document.getElementById('typing-text');
        const roles = [
            "Designer", 
            "Artist", 
            "Developer", 
            "Gamer", 
            "Student", 
            "Graphic Designer"
        ];
        
        let roleIndex = 0;
        let charIndex = 0;
        let isBackspacing = false;
        let typingDelay = 120;

        function runTypingCycle() {
            const currentRole = roles[roleIndex];
            
            if (isBackspacing) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingDelay = 60;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingDelay = 120;
            }

            if (!isBackspacing && charIndex === currentRole.length) {
                typingDelay = 2000; 
                isBackspacing = true;
            } else if (isBackspacing && charIndex === 0) {
                isBackspacing = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingDelay = 500;
            }

            setTimeout(runTypingCycle, typingDelay);
        }

        window.addEventListener('DOMContentLoaded', () => {
            runTypingCycle();
        });
        function toggleAccordion(btn) {
    const body = btn.nextElementSibling;
    const isOpen = body.classList.contains('open');
    document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.accordion-btn').forEach(b => b.classList.remove('open'));
    if (!isOpen) {
        body.classList.add('open');
        btn.classList.add('open');
    }
}
window.addEventListener('load', () => {
    document.getElementById('main').scrollIntoView();
});