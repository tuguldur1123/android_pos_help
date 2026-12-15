// Дэлгэц дүүрэн зураг харах modal
function openFullscreenImage(element, event) {
    if(event) event.stopPropagation(); 
    const modal = document.getElementById('imageFullscreenModal');
    const modalImg = document.getElementById('fullscreenTargetImage');
    
    modal.style.display = "flex";
    modalImg.src = element.src;
    
    const currentPopup = element.nextElementSibling;
    if(currentPopup) currentPopup.style.display = 'none';
}

function closeFullscreenImage() {
    document.getElementById('imageFullscreenModal').style.display = "none";
}

// Зургийг томруулж харуулах (Zoom Popup) функц
function initZoomBehavior(container) {
    if (!container) return;
    const img = container.querySelector('.init-zoom');
    const popup = container.querySelector('.zoom-popup');

    container.addEventListener('mousemove', (e) => {
        if(document.getElementById('imageFullscreenModal').style.display === "flex") {
            popup.style.display = 'none';
            return;
        }
        popup.style.display = 'block';
        
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;
        
        popup.style.backgroundImage = `url('${img.src}')`;
        popup.style.backgroundSize = `${rect.width * 4.5}px ${rect.height * 4.5}px`;
        popup.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
    });

    container.addEventListener('mouseleave', () => {
        popup.style.display = 'none';
    });
}

// Хуудас ачаалагдах үед Zoom тохиргоог бүх зурагт идэвхжүүлэх
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.zoom-container').forEach(container => {
        initZoomBehavior(container);
    });
});

// Навигацийн функцүүд
function showStep1() {
    document.getElementById('opt1').checked = true;
    setTimeout(function() {
        document.getElementById('main-page').classList.add('hidden');
        document.getElementById('step1-page').classList.remove('hidden');
        resetSelection();
    }, 200); 
}

function goToMain() {
    document.getElementById('step1-page').classList.add('hidden');
    document.getElementById('main-page').classList.remove('hidden');
    document.getElementById('opt1').checked = false;
}

function showOfflineGuidePage() {
    document.getElementById('main-page').classList.add('hidden');
    document.getElementById('offline-guide-page').classList.remove('hidden');
    document.getElementById('opt3').checked = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showOfflineGuideNextPage() {
    document.getElementById('offline-guide-page').classList.add('hidden');
    document.getElementById('offline-guide-next-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackFromOfflineGuideNext() {
    document.getElementById('offline-guide-next-page').classList.add('hidden');
    document.getElementById('offline-guide-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToMainFromOfflineGuide() {
    document.getElementById('offline-guide-page').classList.add('hidden');
    document.getElementById('offline-guide-next-page').classList.add('hidden');
    document.getElementById('main-page').classList.remove('hidden');
    document.getElementById('opt3').checked = false;
    document.getElementById('opt4').checked = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showOnlineGuidePage() {
    document.getElementById('main-page').classList.add('hidden');
    document.getElementById('online-guide-page').classList.remove('hidden');
    document.getElementById('opt4').checked = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showOnlineGuideNextPage() {
    document.getElementById('online-guide-page').classList.add('hidden');
    document.getElementById('online-guide-next-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBackFromOnlineGuideNext() {
    document.getElementById('online-guide-next-page').classList.add('hidden');
    document.getElementById('online-guide-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToMainFromOnlineGuide() {
    document.getElementById('online-guide-page').classList.add('hidden');
    document.getElementById('online-guide-next-page').classList.add('hidden');
    document.getElementById('main-page').classList.remove('hidden');
    document.getElementById('opt4').checked = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectWifiOption(status) {
    const radioOff = document.getElementById('wifi_status_off');
    const radioOn = document.getElementById('wifi_status_on');
    const cardOff = document.getElementById('card-off');
    const cardOn = document.getElementById('card-on');
    const nextBtn = document.getElementById('next-to-step2');

    if (status === 'on') {
        radioOn.checked = true;
        cardOn.classList.add('selected');
        cardOff.classList.remove('selected');
        nextBtn.classList.remove('hidden');
    } else if (status === 'off') {
        radioOff.checked = true;
        cardOff.classList.add('selected');
        cardOn.classList.remove('selected');
        nextBtn.classList.add('hidden');
    }
}

function showStep2() {
    document.getElementById('step1-page').classList.add('hidden');
    document.getElementById('step2-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const video = document.getElementById('instruction-vid');
    video.currentTime = 0;
    video.play().catch(error => console.log(error));
}

function selectUacOption(type) {
    const radioDomain = document.getElementById('uac_domain');
    const radioNafta = document.getElementById('uac_nafta');
    const cardDomain = document.getElementById('uac-card-domain');
    const cardNafta = document.getElementById('uac-card-nafta');
    const nextBtn3 = document.getElementById('next-to-step3');

    if (type === 'domain') {
        radioDomain.checked = true;
        cardDomain.classList.add('selected');
        cardNafta.classList.remove('selected');
    } else if (type === 'nafta') {
        radioNafta.checked = true;
        cardNafta.classList.add('selected');
        cardDomain.classList.remove('selected');
    }
    nextBtn3.classList.remove('hidden');
}

function showStep3() {
    document.getElementById('step2-page').classList.add('hidden');
    document.getElementById('step3-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const resultText = document.getElementById('uac-result-text');
    if(document.getElementById('uac_domain').checked) {
        resultText.innerHTML = "<strong>Нэвтрэх итгэмжлэл (Domainadmin):</strong><br>Username: <strong>domainadmin</strong><br>Password: <strong>Q2d07.r0m</strong>";
    } else {
        resultText.innerHTML = "<strong>Нэвтрэх итгэмжлэл (Naftaservice):</strong><br>Username: <strong>naftaservice</strong><br>Password: <strong>nisshunkhlai</strong>";
    }
}

function handleServiceClick(status) {
    const cardStart = document.getElementById('service-card-start');
    const cardStop = document.getElementById('service-card-stop');
    const radioStart = document.getElementById('status_is_start');
    const radioStop = document.getElementById('status_is_stop');
    const instructionBox = document.getElementById('service-action-instruction');
    const nextBtnStep4 = document.getElementById('next-to-step4');

    instructionBox.classList.remove('hidden');
    nextBtnStep4.classList.remove('hidden'); 

    if (status === 'start') {
        radioStart.checked = true;
        cardStart.classList.add('selected');
        cardStop.classList.remove('selected');

        instructionBox.innerHTML = `
            <strong>Гүйцэтгэх үйлдэл:</strong> Цонхны зүүн талд байрлах <strong>"Start the service"</strong> товчлуур дээр дарж үйлчилгээг асаана уу. 
            Асаасны дараа таны computer дээрх төлөв доорх зураг шиг <strong>Stop / Restart</strong> болж өөрчлөгдөх ёстой.
            <div class="zoom-container">
                <img src="src/service/services_stop.png" alt="Үйлчилгээ ассаны дараах төлөв" class="service-large-image init-zoom" onclick="openFullscreenImage(this, event)">
                <div class="zoom-popup"></div>
            </div>
        `;
        initZoomBehavior(instructionBox.querySelector('.zoom-container'));
    } 
    else if (status === 'stop') {
        radioStop.checked = true;
        cardStop.classList.add('selected');
        cardStart.classList.remove('selected');

        instructionBox.innerHTML = `
            <strong>Гүйцэтгэх үйлдэл:</strong> Үйлчилгээ гацсан байх магадлалтай тул эхлээд зүүн талын <strong>"Stop the service"</strong> товчлуур дээр дарж үйлчилгээг бүрэн зогсооно.
            <br><br>
            Үүний дараа үйлчилгээ бүрэн зогсож, таны компьютерын дэлгэц шинэчлэгдэн доорх зураг шиг буцаад <strong>"Start"</strong> төлөвтэй болж харагдах ёстой.
            <div class="zoom-container">
                <img src="src/service/services_start.png" alt="Үйлчилгээ зогссоны дараах төлөв" class="service-large-image init-zoom" onclick="openFullscreenImage(this, event)">
                <div class="zoom-popup"></div>
            </div>
            Үүний дараа зүүн талын <strong>"Start the service"</strong> товчийг дахин дарж үйлчилгээгээ дахин ажиллуулаад доорх "Алхам 4" товчийг дарж шилжинэ үү.
        `;
        initZoomBehavior(instructionBox.querySelector('.zoom-container'));
    }
}

function showStep4() {
    document.getElementById('step3-page').classList.add('hidden');
    document.getElementById('step4-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const video = document.getElementById('pts-config-vid');
    video.currentTime = 0;
    video.play().catch(error => console.log(error));
}

function backToStep3() {
    document.getElementById('step4-page').classList.add('hidden');
    document.getElementById('step3-page').classList.remove('hidden');
    document.getElementById('pts-config-vid').pause();
}

function showStep5() {
    document.getElementById('step4-page').classList.add('hidden');
    document.getElementById('step5-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('pts-config-vid').pause();
    
    const finalVideo = document.getElementById('disconnect-vid');
    finalVideo.currentTime = 0;
    finalVideo.play().catch(error => console.log(error));
}

function backToStep4() {
    document.getElementById('step5-page').classList.add('hidden');
    document.getElementById('step4-page').classList.remove('hidden');
    document.getElementById('disconnect-vid').pause();
    document.getElementById('pts-config-vid').play().catch(error => console.log(error));
}

function showStep6() {
    document.getElementById('step5-page').classList.add('hidden');
    document.getElementById('step6-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('disconnect-vid').pause();
}

function backToStep5() {
    document.getElementById('step6-page').classList.add('hidden');
    document.getElementById('step5-page').classList.remove('hidden');
    
    const finalVideo = document.getElementById('disconnect-vid');
    finalVideo.play().catch(error => console.log(error));
}

function goToMainFromStep6() {
    document.getElementById('step6-page').classList.add('hidden');
    document.getElementById('main-page').classList.remove('hidden');
    document.getElementById('opt1').checked = false;
}

// ШИНЭ: Алхам 7-г харуулах функц (IP шалгах)
function showStep7() {
    document.getElementById('step6-page').classList.add('hidden');
    document.getElementById('step7-page').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const ipVid = document.getElementById('ip-address-vid');
    ipVid.currentTime = 0;
    ipVid.play().catch(error => console.log(error));
}

function backToStep6() {
    document.getElementById('step7-page').classList.add('hidden');
    document.getElementById('step6-page').classList.remove('hidden');
    document.getElementById('ip-address-vid').pause();
}

function goToMainFromStep7() {
    document.getElementById('step7-page').classList.add('hidden');
    document.getElementById('main-page').classList.remove('hidden');
    document.getElementById('opt1').checked = false;
    document.getElementById('ip-address-vid').pause();
}

function goToStep1() {
    document.getElementById('step2-page').classList.add('hidden');
    document.getElementById('step1-page').classList.remove('hidden');
    document.getElementById('instruction-vid').pause();
}

function goToStep2() {
    document.getElementById('step3-page').classList.add('hidden');
    document.getElementById('step2-page').classList.remove('hidden');
    document.getElementById('instruction-vid').play().catch(error => console.log(error));
}

function resetSelection() {
    document.getElementById('wifi_status_off').checked = false;
    document.getElementById('wifi_status_on').checked = false;
    document.getElementById('uac_domain').checked = false;
    document.getElementById('uac_nafta').checked = false;
    document.getElementById('status_is_start').checked = false;
    document.getElementById('status_is_stop').checked = false;
    
    document.getElementById('card-off').classList.remove('selected');
    document.getElementById('card-on').classList.remove('selected');
    document.getElementById('uac-card-domain').classList.remove('selected');
    document.getElementById('uac-card-nafta').classList.remove('selected');
    
    document.getElementById('service-card-start').classList.remove('hidden', 'selected');
    document.getElementById('service-card-stop').classList.remove('hidden', 'selected');

    document.getElementById('service-action-instruction').classList.add('hidden');
    document.getElementById('next-to-step2').classList.add('hidden');
    document.getElementById('next-to-step3').classList.add('hidden');
    document.getElementById('next-to-step4').classList.add('hidden');
    
    document.getElementById('instruction-vid').pause();
    document.getElementById('pts-config-vid').pause();
    document.getElementById('disconnect-vid').pause();
    document.getElementById('ip-address-vid').pause();
}