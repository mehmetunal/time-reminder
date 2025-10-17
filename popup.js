
const titleInput = document.getElementById('title');
const messageInput = document.getElementById('message');
const timeInput = document.getElementById('time');
const dailyCheckbox = document.getElementById('daily');
const saveBtn = document.getElementById('saveBtn');
const alarmsList = document.getElementById('alarmsList');
const emptyState = document.getElementById('emptyState');

document.addEventListener('DOMContentLoaded', () => {
    loadAlarms();
});

saveBtn.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const message = messageInput.value.trim();
    const time = timeInput.value;
    const isDaily = dailyCheckbox.checked;

    if (!title) {
        showMessage('Lütfen bir başlık girin!', 'error');
        titleInput.focus();
        return;
    }

    if (!message) {
        showMessage('Lütfen bir mesaj girin!', 'error');
        messageInput.focus();
        return;
    }

    if (!time) {
        showMessage('Lütfen bir saat seçin!', 'error');
        timeInput.focus();
        return;
    }

    const alarm = {
        id: Date.now().toString(),
        title: title,
        message: message,
        time: time,
        isDaily: isDaily,
        createdAt: new Date().toISOString()
    };

    saveAlarm(alarm);
});

function saveAlarm(alarm) {
    chrome.storage.local.get(['alarms'], (result) => {
        const alarms = result.alarms || [];
        alarms.push(alarm);
        
        chrome.storage.local.set({ alarms: alarms }, () => {
            chrome.runtime.sendMessage({
                action: 'createAlarm',
                alarm: alarm
            }, (response) => {
                if (response && response.success) {
                    showMessage('Hatırlatıcı başarıyla oluşturuldu!', 'success');
                    clearForm();
                    loadAlarms();
                } else {
                    showMessage('Bir hata oluştu!', 'error');
                }
            });
        });
    });
}

function loadAlarms() {
    chrome.storage.local.get(['alarms'], (result) => {
        const alarms = result.alarms || [];
        
        if (alarms.length === 0) {
            emptyState.classList.remove('hidden');
            alarmsList.innerHTML = '';
        } else {
            emptyState.classList.add('hidden');
            displayAlarms(alarms);
        }
    });
}

function displayAlarms(alarms) {
    alarmsList.innerHTML = '';
    
    alarms.sort((a, b) => {
        return a.time.localeCompare(b.time);
    });

    alarms.forEach(alarm => {
        const alarmItem = document.createElement('div');
        alarmItem.className = 'alarm-item';
        alarmItem.innerHTML = `
            <div class="alarm-header">
                <span class="alarm-title">${escapeHtml(alarm.title)}</span>
                <span class="alarm-time">${alarm.time}</span>
            </div>
            <div class="alarm-message">${escapeHtml(alarm.message)}</div>
            <div class="alarm-footer">
                <span class="${alarm.isDaily ? 'alarm-daily' : 'alarm-once'}">
                    ${alarm.isDaily ? '🔄 Her gün tekrarla' : '⏰ Tek seferlik'}
                </span>
                <button class="btn-delete" data-id="${alarm.id}">Sil</button>
            </div>
        `;
        
        const deleteBtn = alarmItem.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => {
            deleteAlarm(alarm.id);
        });
        
        alarmsList.appendChild(alarmItem);
    });
}

function deleteAlarm(alarmId) {
    chrome.storage.local.get(['alarms'], (result) => {
        const alarms = result.alarms || [];
        const updatedAlarms = alarms.filter(alarm => alarm.id !== alarmId);
        
        chrome.storage.local.set({ alarms: updatedAlarms }, () => {
            chrome.runtime.sendMessage({
                action: 'deleteAlarm',
                alarmId: alarmId
            });
            
            showMessage('Hatırlatıcı silindi!', 'success');
            loadAlarms();
        });
    });
}

function clearForm() {
    titleInput.value = '';
    messageInput.value = '';
    timeInput.value = '';
    dailyCheckbox.checked = false;
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    
    if (type === 'error') {
        messageDiv.style.background = '#ef4444';
    }
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

