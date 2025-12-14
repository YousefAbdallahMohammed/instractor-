// script.js

// قائمة بالـ Views الرئيسية التي يجب تفعيلها في الشريط الجانبي
const mainViews = ['dashboard', 'courses', 'sessions', 'attendance', 'profile'];

/**
 * دالة لإظهار المحتوى المطلوب وإخفاء البقية.
 */
function showView(viewId, course = null, session = null) {
    // إخفاء جميع الأقسام (Views)
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.remove('active');
    });

    // إظهار القسم المطلوب
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.add('active');
    }

    // تحديث حالة "Active" في الشريط الجانبي (فقط للـ Views الرئيسية)
    if (mainViews.includes(viewId)) {
        document.querySelectorAll('.nav-menu li').forEach(li => {
            li.classList.remove('active');
        });
        const activeLink = document.querySelector(`.nav-menu li[data-view="${viewId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // التعامل الخاص لصفحة Attendance (لتعبئة حقول الكورس والجلسة)
    if (viewId === 'attendance' && course && session) {
        const courseSelect = document.getElementById('course-select');
        const sessionSelect = document.getElementById('session-select');
        
        courseSelect.value = course;
        sessionSelect.value = session.split(' ')[0];
    }
}

// دالة خاصة لزر View Details في Dashboard
function viewSessionAttendance(courseName, sessionName) {
    showView('attendance', courseName, sessionName);
}

/**
 * دالة لإظهار تفاصيل الكورس (Course Details View)
 */
function showCourseDetails(courseName, sessions, startDate, location, enrolled, completedSessions) {
    const courseStatus = 'Active';
    const statusBadgeClass = courseStatus.toLowerCase();

    document.getElementById('course-details-title').textContent = courseName;
    document.getElementById('course-stats-info').innerHTML = `
        Status: <span class="badge ${statusBadgeClass}">${courseStatus}</span> | Sessions: ${sessions} | Start Date: ${startDate} | Location: ${location} | Students enrolled: ${enrolled}
    `;
    document.querySelector('#sessions-tab .completed-info').textContent = `Completed Sessions: ${completedSessions} / ${sessions}`;
    
    changeTab('course-details', 'sessions-tab');
    showView('course-details');
}

/**
 * دالة لإظهار تفاصيل الجلسة (Session Details View)
 */
function showSessionDetails(courseName, sessionNumber, status, date, time, location, totalSessions, enrolled) {
    const statusClass = status.toLowerCase().replace(' ', '-');

    document.getElementById('session-details-title').textContent = `${courseName}: Session ${sessionNumber}`;
    document.getElementById('session-stats-info').innerHTML = `
        Status: <span class="status-badge ${statusClass}">${status}</span> | Total Sessions: ${totalSessions} | Date: ${date} | Time: ${time} | Location: ${location} | Students enrolled: ${enrolled}
    `;
    
    changeTab('session-details', 'session-attendance-tab');
    showView('session-details');
}

/**
 * دالة لتغيير التبويب داخل قسم معين
 */
function changeTab(containerId, tabId) {
    document.querySelectorAll(`#${containerId} .tab-content`).forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');

    document.querySelectorAll(`#${containerId} .tab-header button`).forEach(btn => {
        btn.classList.remove('active');
    });
    const activeButton = document.querySelector(`#${containerId} .tab-header button[onclick*="${tabId}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}


/**
 * دالة لفتح المودال (مع تخصيص لـ Add/Edit Session)
 * @param {string} modalId - الـ ID الخاص بالمودال.
 * @param {boolean} [isEdit=false] - هل هو وضع تعديل أم إضافة.
 */
function openModal(modalId, isEdit = false) {
    document.getElementById(modalId).classList.add('active');
    
    // التعامل الخاص بمودال إضافة/تعديل الجلسة
    if (modalId === 'add-session-modal') {
        const titleElement = document.getElementById('session-modal-title');
        const courseSelectGroup = document.querySelector('#add-session-modal #edit-course').closest('.form-group');
        
        if (isEdit) {
            titleElement.textContent = 'Edit Session';
            // إخفاء حقل اختيار الكورس في وضع التعديل
            if (courseSelectGroup) courseSelectGroup.style.display = 'none'; 
        } else {
            titleElement.textContent = 'Add Session';
            // إظهار حقل اختيار الكورس في وضع الإضافة
            if (courseSelectGroup) courseSelectGroup.style.display = 'flex'; 
        }
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

/**
 * دالة لمعالجة إدخال الحضور وتفعيل زر الحفظ
 */
function handleAttendanceInput() {
    const attendanceTable = document.querySelector('#attendance .attendance-table');
    const saveButton = document.getElementById('save-attendance-btn');

    if (attendanceTable && saveButton) {
        // الاستماع لتغييرات الـ Radio buttons لتفعيل الزر
        attendanceTable.addEventListener('change', (event) => {
            if (event.target.type === 'radio') {
                saveButton.disabled = false;
            }
        });
        
        // عند حفظ البيانات (لغرض المثال)
        saveButton.addEventListener('click', () => {
             alert('Attendance changes saved successfully!');
             saveButton.disabled = true; // إعادة تعطيل الزر بعد الحفظ
        });
    }
}


// إغلاق النافذة عند الضغط خارجها
window.onclick = function(event) {
    document.querySelectorAll('.modal').forEach(modal => {
        if (event.target == modal) {
            modal.classList.remove('active');
        }
    });
}

// تشغيل أول قسم (Dashboard) عند تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', () => {
    showView('dashboard');
    handleAttendanceInput(); 
});