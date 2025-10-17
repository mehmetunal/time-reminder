// Service Worker yüklendiğinde
chrome.runtime.onInstalled.addListener(() => {
    console.log('Zaman Hatırlatıcı uzantısı yüklendi');
    // Mevcut alarmları yükle
    loadAndCreateAlarms();
});

// Service Worker başlatıldığında
chrome.runtime.onStartup.addListener(() => {
    console.log('Chrome başlatıldı, alarmlar yükleniyor');
    loadAndCreateAlarms();
});

// Popup'tan gelen mesajları dinle
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'createAlarm') {
        createAlarm(request.alarm);
        sendResponse({ success: true });
    } else if (request.action === 'deleteAlarm') {
        deleteAlarm(request.alarmId);
        sendResponse({ success: true });
    }
    return true; // Async response için
});

// Alarm tetiklendiğinde
chrome.alarms.onAlarm.addListener((alarm) => {
    handleAlarmTrigger(alarm);
});

// Mevcut alarmları yükle ve oluştur
function loadAndCreateAlarms() {
    chrome.storage.local.get(['alarms'], (result) => {
        const alarms = result.alarms || [];
        
        // Önce tüm alarmları temizle
        chrome.alarms.clearAll(() => {
            // Sonra her birini yeniden oluştur
            alarms.forEach(alarm => {
                createAlarm(alarm);
            });
        });
    });
}

// Alarm oluştur
function createAlarm(alarm) {
    const [hours, minutes] = alarm.time.split(':').map(Number);
    
    // Bir sonraki alarm zamanını hesapla
    const now = new Date();
    const alarmTime = new Date();
    alarmTime.setHours(hours, minutes, 0, 0);
    
    // Eğer alarm zamanı geçmişse, bir sonraki güne ayarla
    if (alarmTime <= now) {
        alarmTime.setDate(alarmTime.getDate() + 1);
    }
    
    const delayInMinutes = (alarmTime.getTime() - now.getTime()) / (1000 * 60);
    
    if (alarm.isDaily) {
        // Her gün tekrarla - 24 saat (1440 dakika) periyotla
        chrome.alarms.create(alarm.id, {
            when: alarmTime.getTime(),
            periodInMinutes: 1440 // 24 saat
        });
    } else {
        // Tek seferlik
        chrome.alarms.create(alarm.id, {
            when: alarmTime.getTime()
        });
    }
    
    console.log(`Alarm oluşturuldu: ${alarm.title} - ${alarm.time} (${delayInMinutes.toFixed(2)} dakika sonra)`);
}

// Alarm'ı sil
function deleteAlarm(alarmId) {
    chrome.alarms.clear(alarmId, (wasCleared) => {
        if (wasCleared) {
            console.log(`Alarm silindi: ${alarmId}`);
        }
    });
}

// Alarm tetiklendiğinde işle
function handleAlarmTrigger(alarm) {
    console.log(`Alarm tetiklendi: ${alarm.name}`);
    
    // Storage'dan alarm bilgilerini al
    chrome.storage.local.get(['alarms'], (result) => {
        const alarms = result.alarms || [];
        const triggeredAlarm = alarms.find(a => a.id === alarm.name);
        
        if (triggeredAlarm) {
            // Bildirim göster
            chrome.notifications.create(alarm.name, {
                type: 'basic',
                iconUrl: 'icons/icon128.png',
                title: triggeredAlarm.title,
                message: triggeredAlarm.message,
                priority: 2,
                requireInteraction: true // Kullanıcı kapatana kadar görünsün
            });
            
            // Eğer tek seferlikse, storage'dan sil
            if (!triggeredAlarm.isDaily) {
                const updatedAlarms = alarms.filter(a => a.id !== alarm.name);
                chrome.storage.local.set({ alarms: updatedAlarms });
            }
        }
    });
}

// Bildirime tıklandığında
chrome.notifications.onClicked.addListener((notificationId) => {
    // Bildirimi kapat
    chrome.notifications.clear(notificationId);
});

// Bildirim kapatıldığında
chrome.notifications.onClosed.addListener((notificationId, byUser) => {
    console.log(`Bildirim kapatıldı: ${notificationId}`);
});

// Her saat başı alarmları kontrol et (ek güvenlik için)
chrome.alarms.create('checkAlarms', {
    periodInMinutes: 60
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'checkAlarms') {
        console.log('Alarmlar kontrol ediliyor...');
        loadAndCreateAlarms();
    }
});

