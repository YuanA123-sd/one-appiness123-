// ==================== 页面加载完成后初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTabs();
    initFAQ();
    initSearch();
    initMobileMenu();
    initScrollToTop();
    initFeedbackForm();
    initSmoothScroll();
});

// ==================== 导航栏交互 ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // 滚动时更新导航高亮
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== Tab 切换 ====================
function initTabs() {
    const tabs = document.querySelectorAll('.module-tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            const container = this.closest('.module-section');
            
            // 切换 tab 按钮状态
            container.querySelectorAll('.module-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 切换内容
            container.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            container.querySelector(`#tab-${tabId}`).classList.add('active');
        });
    });
}

// ==================== FAQ 折叠展开 ====================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-q');
        question.addEventListener('click', function() {
            // 关闭其他打开的 FAQ
            faqItems.forEach(other => {
                if (other !== item && other.classList.contains('open')) {
                    other.classList.remove('open');
                }
            });
            
            // 切换当前 FAQ
            item.classList.toggle('open');
        });
    });
}

// ==================== 全局搜索功能 ====================
function initSearch() {
    const searchInput = document.getElementById('globalSearch');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;
    
    // 所有可搜索的 FAQ 项
    const allFAQs = document.querySelectorAll('.faq-item');
    
    searchInput.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        
        if (query.length < 2) {
            searchResults.classList.remove('show');
            return;
        }
        
        const results = [];
        
        allFAQs.forEach(faq => {
            const keywords = faq.getAttribute('data-keywords') || '';
            const title = faq.querySelector('.faq-q').textContent;
            const content = faq.querySelector('.faq-a').textContent;
            
            if (keywords.includes(query) || title.toLowerCase().includes(query) || content.toLowerCase().includes(query)) {
                // 确定所属模块
                let moduleTag = 'info';
                let moduleClass = '';
                const parentSection = faq.closest('section');
                if (parentSection) {
                    const sectionId = parentSection.id;
                    if (sectionId === 'prep') {
                        moduleTag = '入学准备';
                        moduleClass = 'prep';
                    } else if (sectionId === 'study') {
                        moduleTag = '学习教务';
                        moduleClass = 'study';
                    } else if (sectionId === 'life') {
                        moduleTag = '校园成长';
                        moduleClass = 'life';
                    }
                }
                
                results.push({
                    title: title.replace(/^[^\u4e00-\u9fa5]+/, ''),
                    moduleTag: moduleTag,
                    moduleClass: moduleClass,
                    element: faq
                });
            }
        });
        
        // 显示搜索结果
        if (results.length > 0) {
            searchResults.innerHTML = results.slice(0, 10).map(result => `
                <div class="search-result-item" data-target="${results.indexOf(result)}">
                    <span class="module-tag ${result.moduleClass}">${result.moduleTag}</span>
                    <span>${result.title}</span>
                </div>
            `).join('');
            
            searchResults.classList.add('show');
            
            // 点击搜索结果跳转到对应 FAQ 并展开
            searchResults.querySelectorAll('.search-result-item').forEach((item, index) => {
                item.addEventListener('click', function() {
                    const targetResult = results[parseInt(this.getAttribute('data-target'))];
                    if (targetResult && targetResult.element) {
                        const section = targetResult.element.closest('section');
                        if (section) {
                            section.scrollIntoView({ behavior: 'smooth' });
                            setTimeout(() => {
                                targetResult.element.classList.add('open');
                                targetResult.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }, 500);
                        }
                    }
                    searchResults.classList.remove('show');
                    searchInput.value = '';
                });
            });
        } else {
            searchResults.innerHTML = '<div class="search-result-item">未找到相关内容，试试其他关键词</div>';
            searchResults.classList.add('show');
        }
    });
    
    // 点击其他地方关闭搜索结果
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.remove('show');
        }
    });
    
    // 按 Enter 键关闭搜索结果
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            searchResults.classList.remove('show');
            searchInput.blur();
        }
    });
}

// ==================== 移动端菜单 ====================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const closeBtn = document.getElementById('closeMobileNav');
    
    if (!menuBtn || !mobileNav || !closeBtn) return;
    
    // 创建遮罩层
    let overlay = document.querySelector('.mobile-nav-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'mobile-nav-overlay';
        document.body.appendChild(overlay);
    }
    
    // 打开菜单
    menuBtn.addEventListener('click', function() {
        mobileNav.classList.add('open');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
    
    // 关闭菜单
    function closeMobileNav() {
        mobileNav.classList.remove('open');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    closeBtn.addEventListener('click', closeMobileNav);
    overlay.addEventListener('click', closeMobileNav);
    
    // 点击导航链接关闭菜单
    mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });
}

// ==================== 返回顶部按钮 ====================
function initScrollToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });
    
    btn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== 反馈表单 ====================
function initFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const type = document.getElementById('feedbackType').value;
        const content = document.getElementById('feedbackContent').value.trim();
        const contact = document.getElementById('feedbackContact').value.trim();
        
        if (!content) {
            alert('请输入反馈内容');
            return;
        }
        
        // 模拟提交（实际应用中需要发送到服务器）
        const feedback = {
            type: type,
            content: content,
            contact: contact,
            time: new Date().toLocaleString('zh-CN')
        };
        
        console.log('收到反馈：', feedback);
        
        // 显示成功提示
        alert('感谢您的反馈！我们会尽快处理。\n\n反馈类型：' + getFeedbackTypeName(type) + '\n提交时间：' + feedback.time);
        
        // 重置表单
        form.reset();
    });
    
    function getFeedbackTypeName(type) {
        const names = {
            'suggest': '功能建议',
            'error': '内容纠错',
            'add': '补充内容',
            'other': '其他'
        };
        return names[type] || type;
    }
}

// ==================== 平滑滚动 ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#home') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== 一键复制功能 ====================
function copyText(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const text = element.textContent || element.value;
    
    // 优先使用现代剪贴板 API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showCopySuccess();
        }).catch(() => {
            fallbackCopyText(text);
        });
    } else {
        fallbackCopyText(text);
    }
}

function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        showCopySuccess();
    } catch (err) {
        console.error('复制失败：', err);
        alert('复制失败，请手动复制');
    }
    
    document.body.removeChild(textarea);
}

function showCopySuccess() {
    // 创建成功提示
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #E91E8C, #4A90D9);
        color: white;
        padding: 16px 32px;
        border-radius: 50px;
        font-size: 16px;
        font-weight: 600;
        z-index: 9999;
        animation: fadeInOut 1.5s ease forwards;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;
    toast.textContent = '✓ 复制成功';
    document.body.appendChild(toast);
    
    // 添加动画样式
    if (!document.getElementById('copyAnimationStyle')) {
        const style = document.createElement('style');
        style.id = 'copyAnimationStyle';
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // 移除提示
    setTimeout(() => {
        toast.remove();
    }, 1500);
}

// ==================== 导出到全局 ====================
window.copyText = copyText;
