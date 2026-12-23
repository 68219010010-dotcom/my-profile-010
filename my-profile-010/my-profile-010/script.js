/**
 * ====================================================================
 * My Profile - Portfolio Website Scripts
 * ====================================================================
 * 1. ส่วนทักทายผู้เข้าชม (Greeting & Welcome Message)
 * 2. ส่วนคำนวณค่าบริการพัฒนาเว็บไซต์ (Cost Estimator)
 * 3. ระบบเปลี่ยนธีม (Light Mode / Dark Mode with LocalStorage)
 * 4. ระบบหน้าต่างแสดงรายละเอียดผลงาน (Project Details Modal)
 * 5. ระบบกรองหมวดหมู่ผลงาน (Project Filter System)
 * 6. ระบบแบบฟอร์มสมัครสมาชิก (Registration Form)
 * ====================================================================
 */

// ====================================================================
// 1. ส่วนทักทายผู้เข้าชม (Greeting & Welcome Message)
// ====================================================================
const greetingBtn = document.getElementById('greetingBtn');
const message = document.getElementById('greetingMessage');
const welcomeMessage = document.getElementById('welcomeMessage');

// รับชื่อผู้เข้าชมและแสดงข้อความต้อนรับ (ทำงานเฉพาะหน้าที่มี welcomeMessage)
if (welcomeMessage) {
    const visitorName = prompt('กรุณากรอกชื่อของคุณ');

    if (visitorName && visitorName.trim()) {
        welcomeMessage.textContent = `ยินดีต้อนรับคุณ ${visitorName.trim()} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;
    } else {
        welcomeMessage.textContent = 'ยินดีต้อนรับสู่เว็บไซต์ Portfolio ของฉัน';
    }
}

// แสดงข้อความเมื่อคลิกปุ่มทักทาย
if (greetingBtn && message) {
    greetingBtn.addEventListener('click', function () {
        message.textContent = 'สวัสดีครับ ยินดีที่ได้รู้จักครับ';
    });
}

// ====================================================================
// 2. ส่วนคำนวณค่าบริการพัฒนาเว็บไซต์ (Cost Estimator)
// ====================================================================
const estimateCostBtn = document.getElementById('estimateCostBtn');
const estimateResult = document.getElementById('estimateResult');
const pricePerPage = 500;

if (estimateCostBtn) {
    estimateCostBtn.addEventListener('click', function () {
        const pageInput = prompt('ต้องการพัฒนาเว็บไซต์จำนวนกี่หน้า?');

        if (pageInput === null) {
            return;
        }

        const pageCount = Number(pageInput);
        if (!Number.isInteger(pageCount) || pageCount <= 0) {
            estimateResult.textContent = 'กรุณากรอกจำนวนหน้าเป็นจำนวนเต็มตั้งแต่ 1 หน้าขึ้นไป';
            return;
        }

        const totalCost = pageCount * pricePerPage;
        estimateResult.textContent = `จำนวน ${pageCount.toLocaleString('th-TH')} หน้า รวมค่าบริการ ${totalCost.toLocaleString('th-TH')} บาท`;
    });
}

// ====================================================================
// 3. ระบบเปลี่ยนธีม (Light Mode / Dark Mode)
// ====================================================================
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');
const themeText = document.getElementById('themeText');

/**
 * ฟังก์ชันปรับใช้ธีมตามที่ระบุ ('dark' หรือ 'light')
 * @param {'dark' | 'light'} theme
 */
function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeIcon) themeIcon.textContent = '☀️';
        if (themeText) themeText.textContent = 'Light Mode';
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-pressed', 'true');
            themeToggleBtn.setAttribute('title', 'เปลี่ยนเป็นโหมดสว่าง (Light Mode)');
        }
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (themeIcon) themeIcon.textContent = '🌙';
        if (themeText) themeText.textContent = 'Dark Mode';
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-pressed', 'false');
            themeToggleBtn.setAttribute('title', 'เปลี่ยนเป็นโหมดมืด (Dark Mode)');
        }
        localStorage.setItem('portfolio-theme', 'light');
    }
}

// ตรวจสอบธีมที่เคยบันทึกไว้ใน LocalStorage หรืออ้างอิงตามธีมระบบ
const storedTheme = localStorage.getItem('portfolio-theme');
if (storedTheme === 'dark') {
    applyTheme('dark');
} else if (storedTheme === 'light') {
    applyTheme('light');
} else {
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (systemPrefersDark) {
        applyTheme('dark');
    } else {
        applyTheme('light');
    }
}

// Event Listener สำหรับปุ่มสลับธีม
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
        const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
        applyTheme(isCurrentlyDark ? 'light' : 'dark');
    });
}

// ====================================================================
// 4. ฐานข้อมูลและระบบหน้าต่างแสดงรายละเอียดผลงาน (Project Details Modal)
// ====================================================================
const projectsData = {
    profile: {
        title: 'เว็บไซต์ My Profile',
        image: 'images/project-preview.svg',
        caption: 'ภาพจำลองส่วนต่อประสานและฟังก์ชันของเว็บไซต์ My Profile',
        description: 'เว็บไซต์แนะนำข้อมูลส่วนตัวและผลงาน (Personal Portfolio Website) พัฒนาขึ้นด้วยโครงสร้าง HTML5 ที่ถูกต้องตามหลัก Semantic Web ตกแต่งสไตล์ด้วย CSS3 พร้อมระบบ Responsive Design รองรับทุกขนาดหน้าจอ และควบคุมการโต้ตอบด้วย JavaScript (Vanilla JS) โดยไม่พึ่งพา Framework ภายนอก',
        features: [
            '<strong>ระบบเปลี่ยนธีม (Theme Mode):</strong> รองรับการสลับโหมด Light Mode และ Dark Mode ได้อย่างราบรื่น สบายตา พร้อมบันทึกสถานะลงใน LocalStorage',
            '<strong>ระบบกรองผลงาน (Project Filter):</strong> กรองผลงานตามหมวดหมู่ หรือแสดงทั้งหมดได้อย่างสะดวกรวดเร็ว',
            '<strong>หน้าต่างรายละเอียดผลงาน (Project Details Modal):</strong> มีปุ่มดูรายละเอียด แสดงชื่อผลงาน คำอธิบายอย่างเป็นระเบียบ และภาพประกอบ พร้อมปุ่มปิดหน้าต่าง',
            '<strong>ระบบคำนวณราคา (Cost Estimator):</strong> คำนวณราคาประเมินการพัฒนาเว็บไซต์ตามจำนวนหน้าที่ผู้ใช้ระบุได้แบบอัตโนมัติ',
            '<strong>การออกแบบ Responsive:</strong> จัดเลย์เอาต์ให้สวยงามเป็นระเบียบทั้งบน Desktop, Tablet และ Mobile'
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive UI']
    },
    gpa: {
        title: 'ระบบคำนวณผลการเรียน (GPA Calculator)',
        image: 'images/project-app.svg',
        caption: 'ภาพจำลองแอปพลิเคชันคำนวณผลการเรียนและเกรดเฉลี่ยสะสม',
        description: 'เว็บแอปพลิเคชันสำหรับคำนวณเกรดเฉลี่ยสะสม (GPA/GPAX) และบันทึกผลการเรียนของนักศึกษา ช่วยให้สามารถวางแผนการเรียนได้อย่างมีประสิทธิภาพ พัฒนาด้วย JavaScript แท้ที่ทำงานได้อย่างรวดเร็ว ถูกต้อง และแม่นยำ',
        features: [
            '<strong>คำนวณผลลัพธ์อัตโนมัติ:</strong> ประมวลผลเกรดเฉลี่ยสะสมและหน่วยกิตรวมแบบ Real-time',
            '<strong>เกณฑ์คะแนนมาตรฐาน:</strong> รองรับการคำนวณเกรด A, B+, B, C+, C, D+, D, F ตามมาตรฐานสากล',
            '<strong>สรุปสถานะการเรียน:</strong> แสดงแถบสถานะและผลการเรียนในรูปแบบที่อ่านง่ายและชัดเจน',
            '<strong>รองรับทุกอุปกรณ์:</strong> ใช้งานได้สะดวกทั้งบนสมาร์ตโฟน แท็บเล็ต และคอมพิวเตอร์'
        ],
        tags: ['JavaScript (ES6+)', 'Web Application', 'HTML5', 'CSS3']
    },
    ecommerce: {
        title: 'ระบบร้านค้าออนไลน์ (E-Commerce UI Design)',
        image: 'images/project-design.svg',
        caption: 'ภาพจำลองการออกแบบส่วนต่อประสานร้านค้าออนไลน์ Modern Store',
        description: 'การออกแบบและพัฒนาหน้าตาของระบบร้านค้าออนไลน์ (E-Commerce Web Design) โดยมุ่งเน้นการจัดวาง Layout ที่เป็นระเบียบ สวยงาม ทันสมัย และใช้งานง่าย (User-Friendly Interface) ด้วย CSS Grid และ Flexbox',
        features: [
            '<strong>การจัดวางแบบ Dynamic Grid:</strong> แสดงรายการสินค้าที่ปรับขนาดและการเรียงตัวตามขนาดหน้าจออย่างสมบูรณ์แบบ',
            '<strong>ดีไซน์ทันสมัยและสะดุดตา:</strong> ใช้โทนสี Gradient และ Contrast ที่ดึงดูดสายตาและสร้างประสบการณ์ที่ดีต่อผู้ใช้',
            '<strong>จำลองระบบตะกร้าสินค้า:</strong> มี UI สำหรับการเลือกสินค้าและการแสดงยอดรวมในตะกร้า',
            '<strong>Mobile-First Design:</strong> โครงสร้างยืดหยุ่นรองรับการสั่งซื้อผ่านมือถือได้อย่างสะดวกสบาย'
        ],
        tags: ['CSS Grid', 'Flexbox', 'UI/UX Design', 'Responsive Web']
    }
};

const projectModal = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const closeModalFooterBtn = document.getElementById('closeModalFooterBtn');

const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalDescription = document.getElementById('modalDescription');
const modalFeatures = document.getElementById('modalFeatures');
const modalTags = document.getElementById('modalTags');

let lastFocusedElement = null;

/**
 * ฟังก์ชันเปิดหน้าต่างแสดงรายละเอียดผลงานตาม ID ของผลงาน
 * @param {string} projectId
 */
function openProjectModal(projectId) {
    if (!projectModal) return;

    const data = projectsData[projectId] || projectsData.profile;

    // อัปเดตข้อมูลใน Modal ให้ตรงกับผลงานที่เลือก
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalImage) {
        modalImage.src = data.image;
        modalImage.alt = `ภาพประกอบ ${data.title}`;
    }
    if (modalCaption) modalCaption.textContent = data.caption;
    if (modalDescription) modalDescription.textContent = data.description;

    if (modalFeatures) {
        modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
    }

    if (modalTags) {
        modalTags.innerHTML = data.tags.map(t => `<span class="tech-tag">${t}</span>`).join('');
    }

    projectModal.hidden = false;
    requestAnimationFrame(() => {
        projectModal.classList.add('is-open');
    });
    document.body.classList.add('modal-open');

    if (closeModalBtn) {
        closeModalBtn.focus();
    }
}

/**
 * ฟังก์ชันปิดหน้าต่างแสดงรายละเอียดผลงาน
 */
function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
        if (!projectModal.classList.contains('is-open')) {
            projectModal.hidden = true;
        }
    }, 250);

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

// ผูก Event Listener กับปุ่มดูรายละเอียดทุกปุ่มในโปรเจกต์
document.querySelectorAll('.btn-project-details').forEach(button => {
    button.addEventListener('click', function () {
        lastFocusedElement = this;
        const projectId = this.getAttribute('data-project-id') || 'profile';
        openProjectModal(projectId);
    });
});

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeProjectModal);
}

if (closeModalFooterBtn) {
    closeModalFooterBtn.addEventListener('click', closeProjectModal);
}

// ปิด Modal เมื่อคลิกที่ฉากหลังภายนอกกล่องเนื้อหา
if (projectModal) {
    projectModal.addEventListener('click', function (event) {
        if (event.target === projectModal) {
            closeProjectModal();
        }
    });
}

// ปิด Modal เมื่อกดปุ่ม Escape บนแป้นพิมพ์
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && projectModal && !projectModal.hidden) {
        closeProjectModal();
    }
});

// ====================================================================
// 5. ระบบกรองหมวดหมู่ผลงาน (Project Filter System)
// ====================================================================
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const noProjectsMessage = document.getElementById('noProjectsMessage');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filterValue = this.getAttribute('data-filter');

            // 1. ปรับสถานะปุ่ม Active
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');

            // 2. กรองผลงานตามหมวดหมู่ หรือแสดงทั้งหมด ('all')
            let visibleItemCount = 0;
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.classList.remove('is-hidden');
                    visibleItemCount++;
                } else {
                    item.classList.add('is-hidden');
                }
            });

            // 3. แสดงหรือซ่อนข้อความแจ้งเตือนเมื่อไม่พบผลงาน
            if (noProjectsMessage) {
                noProjectsMessage.hidden = visibleItemCount > 0;
            }
        });
    });
}

// ====================================================================
// 6. ระบบแบบฟอร์มสมัครสมาชิก (Registration Form)
// ====================================================================
const registerForm = document.getElementById('registerForm');
const registerResult = document.getElementById('registerResult');

if (registerForm && registerResult) {
    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const formData = new FormData(registerForm);
        const hobbies = formData.getAll('hobbies[]');

        const summaryRows = [
            ['ชื่อ-นามสกุล', formData.get('fullname') || '-'],
            ['อีเมล', formData.get('email') || '-'],
            ['เบอร์โทรศัพท์', formData.get('phone') || '-'],
            ['วันเดือนปีเกิด', formData.get('birthdate') || '-'],
            ['เพศ', formData.get('gender') || '-'],
            ['งานอดิเรก', hobbies.length > 0 ? hobbies.join(', ') : 'ไม่ได้ระบุ'],
            ['ระดับการศึกษา', formData.get('education') || '-']
        ];

        registerResult.innerHTML = '';

        const heading = document.createElement('h2');
        heading.textContent = '✅ สมัครสมาชิกเรียบร้อยแล้ว';
        registerResult.appendChild(heading);

        const list = document.createElement('ul');
        list.className = 'register-result-list';

        summaryRows.forEach(([label, value]) => {
            const item = document.createElement('li');
            const strong = document.createElement('strong');
            strong.textContent = `${label}: `;
            item.appendChild(strong);
            item.appendChild(document.createTextNode(String(value)));
            list.appendChild(item);
        });

        registerResult.appendChild(list);
        registerResult.hidden = false;
        registerResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    registerForm.addEventListener('reset', function () {
        registerResult.hidden = true;
        registerResult.innerHTML = '';
    });
}

// ====================================================================
// 7. ทดสอบการเชื่อมต่อ Supabase (Supabase Connection Test)
// ====================================================================
window.testConnection = async function testConnection() {
  try {
    const { data, error } = await window.supabaseClient
      .from('profiles').select('id, full_name, nickname, bio')
      .order('id', { ascending: true }).limit(1).maybeSingle();
    if (error) throw error;
    if (!data) return console.warn("⚠️ ไม่พบแถวที่อ่านได้ใน profiles");
    console.log("✅ เชื่อมต่อ Supabase สำเร็จ");
    console.log("✅ อ่านข้อมูลจากตาราง profiles สำเร็จ");
    console.log(data);
  } catch (error) {
    console.error("❌ เชื่อมต่อหรืออ่านข้อมูลไม่สำเร็จ", error.message);
  }
};
window.testConnection();
