// دالة التحكم في النافذة
function openModal(platform) {
    const modal = document.getElementById('loginModal');
    const submitBtn = document.getElementById('submitBtn');
    const modalTitle = document.getElementById('modalTitle');
    const loginTypeInput = document.getElementById('loginType');

    // تعيين نوع المنصة في الحقل المخفي لـ SET
    loginTypeInput.value = platform;
    
    // إظهار المودال
    modal.style.display = 'block';

    // تغيير الثيم بناءً على المنصة
    if (platform === 'facebook') {
        submitBtn.style.backgroundColor = '#1877f2';
        modalTitle.innerText = 'Login with Facebook';
        modalTitle.style.color = '#1877f2';
    } else {
        submitBtn.style.backgroundColor = '#0095f6';
        modalTitle.innerText = 'Login with Instagram';
        modalTitle.style.color = '#c13584';
    }
}

// ربط النقرات بالأزرار
document.getElementById('fb-btn').addEventListener('click', () => openModal('facebook'));
document.getElementById('ig-btn').addEventListener('click', () => openModal('instagram'));

// إغلاق النافذة عند الضغط خارج المربع الأبيض
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}