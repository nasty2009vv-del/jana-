// --- الإعدادات ---
const START_DATE = "2025-09-18"; // هذا التاريخ سيجعل العداد يبدأ من 220 يوماً ويزيد تلقائياً كل يوم
const CORRECT_PASS = "2026-12-02";

// 1. نظام الدخول وتصفية التاريخ
const dateInput = document.getElementById('datePass');

dateInput.addEventListener('input', function (e) {
    let inputValue = e.target.value.replace(/\D/g, '');
    if (inputValue.length > 4 && inputValue.length <= 6) {
        inputValue = inputValue.slice(0, 4) + '-' + inputValue.slice(4);
    } else if (inputValue.length > 6) {
        inputValue = inputValue.slice(0, 4) + '-' + inputValue.slice(4, 6) + '-' + inputValue.slice(6, 8);
    }
    e.target.value = inputValue;
});

function unlock() {
    const val = document.getElementById('datePass').value;

    // السماح بالشكلين: مع الصفر وبدون الصفر لتسهيل الدخول
    if(val === CORRECT_PASS || val === "2026-12-2") {
        const login = document.getElementById('login-screen');
        login.style.opacity = '0';
        
        setTimeout(() => {
            login.style.display = 'none';
            // Start the spectacular elements right after fading out!
            startTypewriter();
            initCounter();
            createParticles();
            startMusic();
        }, 500); // 500ms allows the CSS transition-opacity to play
        
    } else {
        const card = document.querySelector('.login-card');
        card.classList.remove('error-shake');
        void card.offsetWidth; // trigger reflow
        card.classList.add('error-shake');
        
        setTimeout(() => {
            alert("التاريخ غير صحيح يا روحي ❌");
        }, 350);
    }
}

// 2. عداد الأيام مع Number Counter Animation
function initCounter() {
    const start = new Date(START_DATE);
    const now = new Date();
    
    // حساب فارق الأيام
    let targetDiff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    if (targetDiff < 0) targetDiff = 0;
    
    const counterEl = document.getElementById('counter');
    let current = 0;
    
    // إعدادات وقت وتوزيع الحركة (تصاعدي طوال ثانيتين أو أقل قليلاً)
    const duration = 1500; // ms
    const chunks = 40;     // تحديث 40 مرة خلال الـ 1.5 ثانية (لكي يكون سلساً)
    const stepTime = duration / chunks; 
    const increment = Math.ceil(targetDiff / chunks) || 1;
    
    if (targetDiff === 0) {
        counterEl.innerText = `نحن معاً منذ 0 يوماً`;
        return;
    }
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetDiff) {
            current = targetDiff;
            clearInterval(timer);
        }
        counterEl.innerText = `نحن معاً منذ ${current} يوماً`;
    }, stepTime);
}

// 3. تأثير الكتابة التدريجية (Typewriter)
function startTypewriter() {
    const text = "عالمنا الصغير ✨";
    const el = document.getElementById('typewriter-text');
    
    // تفريغ النص للبدء بالكتابة الحرفية
    el.innerHTML = "";
    el.classList.add("typewriter");
    
    let i = 0;
    function type() {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 120); // سرعة متوسطة لطيفة
        } else {
            // الإبقاء على المؤشر يرمش لثانيتين ثم إخفاؤه
            setTimeout(() => {
                el.style.borderRight = "none";
            }, 2500);
        }
    }
    // تأخير نصف ثانية بعد فتح الصفحة قبل بدء الكتابة
    setTimeout(type, 300);
}

// 4. تساقط الجزيئات (Particles) السحري
function createParticles() {
    const container = document.getElementById('particles-container');
    const symbols = ['❤️', '✨', '💖', '⭐', '🌸'];
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        
        // المواضع العشوائية والحجم والمدة
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 6 + 6) + 's'; // 6s - 12s
        particle.style.fontSize = (Math.random() * 1.5 + 0.8) + 'rem';
        // إضافة طبقة شفافة عشوائية
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        
        container.appendChild(particle);
        
        // مسح العنصر بعد انتهاء سقوطه من الـ DOM
        setTimeout(() => {
            if(particle.parentNode) {
                particle.remove();
            }
        }, 13000); 
    }, 500); // إطلاق جسيم كل نصف ثانية (تأثير خفيف وغير مزعج)
}

// --- نظام التبديل بين الأقسام (Tabs) ---
function changeTab(id, btn) {
    // إخفاء جميع الأقسام
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('block');
        s.classList.add('hidden');
    });
    
    // إزالة التنسيق النشط من كل الأزرار
    document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('bg-primary', 'text-white', '!border-primary');
        b.classList.add('text-gray-600');
    });
    
    // إظهار القسم المحدد
    document.getElementById(id).classList.remove('hidden');
    document.getElementById(id).classList.add('block');
    
    // تفعيل الزر المرتبط وتلونه
    btn.classList.remove('text-gray-600');
    btn.classList.add('bg-primary', 'text-white', '!border-primary');
}

// تحديد التبويب الأول وحالته المرئية
document.addEventListener('DOMContentLoaded', () => {
    // الزر الأول يكون نشطاً بصرياً (Home)
    const firstTabBtn = document.querySelector('.nav-btn');
    if (firstTabBtn) {
        firstTabBtn.classList.remove('text-gray-600');
        firstTabBtn.classList.add('bg-primary', 'text-white', '!border-primary');
    }
});

// --- نظام الرسائل المتكامل ---
function saveMsg() {
    const input = document.getElementById('msgInput');
    if(!input.value.trim()) return;
    
    let data = JSON.parse(localStorage.getItem('msgs') || "[]");
    data.unshift({ text: input.value, date: new Date().toLocaleDateString('ar-EG') });
    localStorage.setItem('msgs', JSON.stringify(data));
    
    input.value = "";
    loadMsgs();
}

function loadMsgs() {
    const list = document.getElementById('msgsList');
    let data = JSON.parse(localStorage.getItem('msgs') || "[]");
    
    list.innerHTML = data.map(m => `
        <div class="glass-effect p-6 rounded-3xl transform hover:scale-[1.01] transition-transform duration-300 relative overflow-hidden group">
            <div class="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <p class="mb-3 text-gray-800 font-bold leading-relaxed text-lg z-10 relative">${m.text}</p>
            <small class="text-primary font-bold text-sm tracking-wider z-10 relative opacity-80">${m.date}</small>
        </div>
    `).join('');
}

// --- رفع الصور من الجهاز ---
function uploadImg(input) {
    const file = input.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64 = e.target.result;
        
        // حفظ في localStorage
        let data = JSON.parse(localStorage.getItem('imgs') || "[]");
        data.unshift(base64);
        localStorage.setItem('imgs', JSON.stringify(data));
        
        // إعادة تعيين الزر وعرض رسالة نجاح
        input.value = "";
        const status = document.getElementById('uploadStatus');
        status.classList.remove('hidden');
        setTimeout(() => status.classList.add('hidden'), 3000);
        
        loadImgs();
    };
    reader.readAsDataURL(file);
}

function loadImgs() {
    const grid = document.getElementById('photoGrid');
    let data = JSON.parse(localStorage.getItem('imgs') || "[]");
    
    grid.innerHTML = data.map(src => `
        <div onclick="openLightbox('${src}')"
             class="relative w-full h-[180px] rounded-3xl bg-cover bg-center shadow-lg transform hover:scale-[1.05] hover:z-10 transition-all duration-300 border-[3px] border-white/60 group cursor-pointer" 
             style="background-image: url('${src}')">
             <div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors rounded-3xl"></div>
        </div>
    `).join('');
}

// --- رسالة الحب المفاجئة ---
function randomLove() {
    let data = JSON.parse(localStorage.getItem('msgs') || "[]");
    if(data.length > 0) {
        alert("رسالة لكِ: \n\n" + data[Math.floor(Math.random()*data.length)].text + "\n\n❤️");
    } else {
        alert("لا توجد رسائل مخزنة بعد، يجب أن تبدئي بكتابة ذكرى جميلة أولاً! ✨🙈");
    }
}

// --- نظام الفويسات (نبضي) ---
let currentVoice = null;
let currentVoiceBtn = null;
let voiceTimerInterval = null;

function toggleVoice(id, btn) {
    const audio = document.getElementById(id);
    const icon = btn.querySelector('.voice-icon');

    // إيقاف الصوت الحالي لو كان شاغل
    if (currentVoice && currentVoice !== audio) {
        currentVoice.pause();
        currentVoice.currentTime = 0;
        if (currentVoiceBtn) {
            currentVoiceBtn.querySelector('.voice-icon').innerText = '▶';
            stopWaveAnimation(currentVoice.id);
        }
        clearInterval(voiceTimerInterval);
    }

    if (audio.paused) {
        audio.play();
        icon.innerText = '⏸';
        currentVoice = audio;
        currentVoiceBtn = btn;
        startWaveAnimation(id);
        startVoiceTimer(id);
    } else {
        audio.pause();
        icon.innerText = '▶';
        currentVoice = null;
        currentVoiceBtn = null;
        stopWaveAnimation(id);
        clearInterval(voiceTimerInterval);
    }
}

function resetVoice(id) {
    const btn = document.querySelector(`[onclick="toggleVoice('${id}', this)"]`);
    if (btn) btn.querySelector('.voice-icon').innerText = '▶';
    stopWaveAnimation(id);
    clearInterval(voiceTimerInterval);
    currentVoice = null;
    currentVoiceBtn = null;
    document.getElementById('time-' + id).innerText = '0:00';
}

function startVoiceTimer(id) {
    clearInterval(voiceTimerInterval);
    const audio = document.getElementById(id);
    const timeEl = document.getElementById('time-' + id);

    voiceTimerInterval = setInterval(() => {
        const s = Math.floor(audio.currentTime);
        const min = Math.floor(s / 60);
        const sec = s % 60;
        timeEl.innerText = `${min}:${sec.toString().padStart(2, '0')}`;
    }, 500);
}

function startWaveAnimation(id) {
    const wave = document.getElementById('wave-' + id);
    if (!wave) return;
    wave.querySelectorAll('.wave-bar').forEach((bar, i) => {
        bar.style.animation = `waveAnim ${0.4 + (i % 5) * 0.1}s ease-in-out infinite alternate`;
    });
}

function stopWaveAnimation(id) {
    const wave = document.getElementById('wave-' + id);
    if (!wave) return;
    wave.querySelectorAll('.wave-bar').forEach(bar => {
        bar.style.animation = 'none';
    });
}

// --- تشغيل/إيقاف الفيديوهات الشخصية ---
function toggleVid(videoId, btn) {
    const video = document.getElementById(videoId);
    const icon = btn.querySelector('.vid-icon');
    
    if (video.paused) {
        video.play();
        icon.innerText = '⏸️';
        btn.querySelector('div').style.opacity = '0.6';
    } else {
        video.pause();
        icon.innerText = '▶️';
        btn.querySelector('div').style.opacity = '1';
    }
}

// --- معرض الصور (Lightbox) ---
function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lightboxImg').src = src;
    lb.classList.remove('hidden');
    lb.classList.add('flex');
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.add('hidden');
    lb.classList.remove('flex');
    document.getElementById('lightboxImg').src = '';
}

// --- نظام الموسيقى ---
let musicStarted = false;

function startMusic() {
    if (musicStarted) return; // If already playing, do nothing
    
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggleBtn');
    const icon = document.getElementById('musicIcon');
    
    musicBtn.classList.remove('hidden');
    musicBtn.classList.add('flex');
    
    bgMusic.volume = 0.5; // مستوى صوت ناعم ومريح
    bgMusic.play().then(() => {
        musicStarted = true;
        icon.innerText = '🎵';
        icon.classList.add('animate-[spin_4s_linear_infinite]');
    }).catch(e => {
        icon.innerText = '▶️';
        icon.classList.remove('animate-[spin_4s_linear_infinite]');
    });
}

function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const icon = document.getElementById('musicIcon');
    
    if(bgMusic.paused) {
        bgMusic.play();
        icon.innerText = '🎵';
        icon.classList.add('animate-[spin_4s_linear_infinite]');
    } else {
        bgMusic.pause();
        icon.innerText = '⏸️';
        icon.classList.remove('animate-[spin_4s_linear_infinite]');
    }
}

// محاولة تشغيل الأغنية فوراً عند أي تفاعل بسيط (نقرة، كتابة، لمس) في شاشة الدخول
function attemptInitialPlay() {
    if (musicStarted) return;
    
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggleBtn');
    const icon = document.getElementById('musicIcon');
    
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
        musicStarted = true;
        musicBtn.classList.remove('hidden');
        musicBtn.classList.add('flex');
        icon.innerText = '🎵';
        icon.classList.add('animate-[spin_4s_linear_infinite]');
        
        // مسح المستمعات بعد التشغيل الناجح
        ['click', 'touchstart', 'keydown'].forEach(evt => 
            document.removeEventListener(evt, attemptInitialPlay)
        );
    }).catch(e => {
        // تم رفض التشغيل التلقائي من المتصفح لعدم وجود تفاعل كافي بعد
    });
}

['click', 'touchstart', 'keydown'].forEach(evt => 
    document.addEventListener(evt, attemptInitialPlay)
);

// تهيئة أوليّة للبيانات
loadMsgs();
loadImgs();
loadPersonalImgs();
loadPersonalVideos();

// --- الصور الشخصية والفيديوهات ---
function uploadPersonalImg(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        let data = JSON.parse(localStorage.getItem('personalImgs') || "[]");
        data.unshift(e.target.result);
        localStorage.setItem('personalImgs', JSON.stringify(data));

        input.value = "";
        const status = document.getElementById('personalImgStatus');
        status.classList.remove('hidden');
        setTimeout(() => status.classList.add('hidden'), 3000);

        loadPersonalImgs();
    };
    reader.readAsDataURL(file);
}

function loadPersonalImgs() {
    const grid = document.getElementById('personalImgGrid');
    if (!grid) return;
    let data = JSON.parse(localStorage.getItem('personalImgs') || "[]");

    grid.innerHTML = data.map(src => `
        <div onclick="openLightbox('${src}')" 
             class="relative w-full h-[180px] rounded-3xl bg-cover bg-center shadow-lg border-[3px] border-white/60 cursor-pointer transform hover:scale-[1.04] hover:z-10 transition-all duration-300 group"
             style="background-image: url('${src}')">
            <div class="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors rounded-3xl"></div>
        </div>
    `).join('');
}

function uploadPersonalVideo(input) {
    const file = input.files[0];
    if (!file) return;

    // استخدام Blob URL لأن الفيديوهات كبيرة ولا تناسب localStorage
    const blobUrl = URL.createObjectURL(file);

    // عرض الفيديو فوراً بدون حفظه في localStorage (حجمه كبير)
    const grid = document.getElementById('personalVideoGrid');
    const wrapper = document.createElement('div');
    wrapper.className = "glass-effect p-3 rounded-3xl shadow-xl overflow-hidden";
    wrapper.innerHTML = `
        <video controls class="w-full rounded-2xl max-h-[300px] bg-black/5" src="${blobUrl}">
            متصفحك لا يدعم تشغيل الفيديو.
        </video>
        <p class="text-center text-xs text-gray-400 font-semibold mt-2">📌 ملاحظة: الفيديو يبقى حتى تُغلق الصفحة</p>
    `;
    grid.prepend(wrapper);

    input.value = "";
    const status = document.getElementById('personalVideoStatus');
    status.classList.remove('hidden');
    setTimeout(() => status.classList.add('hidden'), 3000);
}

function loadPersonalVideos() {
    // الفيديوهات تُعرض عبر Blob URLs ولا تُحفظ، تمسح عند إغلاق الصفحة
    // لا حاجة لتحميل شيء هنا عند البداية
}