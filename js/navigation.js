/**
 * 清晖健康助手 - 统一导航系统
 * Centralized routing & navigation
 */

// ==================== 页面路由映射 ====================
var PAGE_ROUTES = {
    home: 'qinghui-home.html',
    diet: 'qinghui-diet.html',
    exercise: 'qinghui-exercise.html',
    water: 'qinghui-water.html',
    data: 'qinghui-data.html',
    profile: 'qinghui-profile.html',
    notifications: 'qinghui-notifications.html',
    settings: 'qinghui-settings.html',
    aiChat: 'qinghui-ai-chat.html',
    welcome: 'index.html',
    login: 'qinghui-auth.html?mode=login',
    register: 'qinghui-auth.html?mode=register',
    agreement: 'qinghui-agreement.html'
};

// ==================== 统一导航 ====================
function navigateTo(page) {
    var url = PAGE_ROUTES[page];
    if (url) {
        window.location.href = url;
    }
}

// ==================== 统一返回（默认回首页） ====================
function goBack() {
    window.location.href = PAGE_ROUTES.home;
}

// ==================== 键盘事件处理 ====================
function handleEnter(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.currentTarget.click();
    }
}

function handleNavKey(e, el) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
    }
}
