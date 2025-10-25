// ========== Mock 데이터 ==========

searchNews()

// TODO: API 연동 시 fetch('/api/articles')로 대체
const mockArticles = [
    {
        id: 1,
        category: 'technology',
        title: 'AI 반도체 시장, 2025년 200조 돌파 예상',
        summary: 'NVIDIA와 AMD의 경쟁 심화로 AI 칩 시장이 급성장하고 있습니다.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
        date: '2025-10-04',
        views: 15234,
        isTrending: true
    },
    {
        id: 2,
        category: 'finance',
        title: '비트코인, 8천만원 돌파... 기관 투자 본격화',
        summary: '암호화폐 시장에 기관 투자자들의 자금이 대거 유입되고 있습니다.',
        image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=400&fit=crop',
        date: '2025-10-04',
        views: 12890,
        isTrending: true
    },
    {
        id: 3,
        category: 'healthcare',
        title: '알츠하이머 신약, 임상 3상 성공',
        summary: '국내 제약사가 개발한 알츠하이머 치료제가 임상시험에서 효과를 입증했습니다.',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop',
        date: '2025-10-03',
        views: 9456,
        isTrending: true
    },
    {
        id: 4,
        category: 'environment',
        title: '태양광 효율 50% 돌파... 페로브스카이트 혁신',
        summary: '차세대 태양전지 기술이 상용화 단계에 접어들었습니다.',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=400&fit=crop',
        date: '2025-10-03',
        views: 7823,
        isTrending: false
    },
    {
        id: 5,
        category: 'society',
        title: '4일 근무제 확대... 생산성 20% 증가 입증',
        summary: '주 4일 근무제를 도입한 기업들의 긍정적 성과가 속속 보고되고 있습니다.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop',
        date: '2025-10-02',
        views: 11234,
        isTrending: false
    }
];

const categories = [
    { id: 'all', name: '전체', icon: '📰' },
    { id: 'technology', name: '기술', icon: '💻' },
    { id: 'finance', name: '금융', icon: '💰' },
    { id: 'healthcare', name: '헬스케어', icon: '🏥' },
    { id: 'environment', name: '환경', icon: '🌍' },
    { id: 'society', name: '사회', icon: '👥' }
];

// ========== 전역 상태 관리 ==========
let state = {
    selectedCategory: 'all',
    isLoggedIn: false,
    userInterests: [],
    articles: mockArticles
};

// ========== 초기화 함수 ==========
function init() {
    console.log('TrendNow 초기화 시작...');
    renderCategories();
    renderArticles();
    updateStats();
    renderInterestOptions();
    console.log('TrendNow 초기화 완료!');
}

// ========== 카테고리 렌더링 ==========
function renderCategories() {
    const container = document.getElementById('categoryFilters');
    if (!container) {
        console.error('categoryFilters 요소를 찾을 수 없습니다.');
        return;
    }

    container.innerHTML = categories.map(function(cat) {
        const activeClass = state.selectedCategory === cat.id ? 'active' : '';
        return '<button class="category-btn ' + activeClass + '" onclick="selectCategory(\'' + cat.id + '\')">' +
               '<span>' + cat.icon + '</span> ' + cat.name +
               '</button>';
    }).join('');
}

function selectCategory(categoryId) {
    console.log('카테고리 선택:', categoryId);
    state.selectedCategory = categoryId;
    renderCategories();
    renderArticles();
}

// ========== 기사 렌더링 ==========
function renderArticles() {
    console.log('기사 렌더링 시작...');

    // 카테고리별 필터링
    const filtered = state.selectedCategory === 'all'
        ? state.articles
        : state.articles.filter(function(a) {
            return a.category === state.selectedCategory;
        });

    console.log('필터링된 기사 수:', filtered.length);

    // TOP 기사 (큰 카드)
    const topArticleEl = document.getElementById('topArticle');
    if (topArticleEl && filtered[0]) {
        topArticleEl.innerHTML = createArticleCard(filtered[0]);
    }

    // 사이드 기사 (작은 카드 2개)
    const sideContainer = document.getElementById('sideArticles');
    if (sideContainer) {
        sideContainer.innerHTML = '';
        if (filtered[1]) sideContainer.innerHTML += createArticleCard(filtered[1]);
        if (filtered[2]) sideContainer.innerHTML += createArticleCard(filtered[2]);
    }

    // 하단 기사
    const bottomContainer = document.getElementById('bottomArticles');
    if (bottomContainer) {
        bottomContainer.innerHTML = filtered.slice(3).map(function(article) {
            return createArticleCard(article);
        }).join('');
    }
}

function createArticleCard(article) {
    const categoryObj = categories.find(function(c) {
        return c.id === article.category;
    });
    const categoryName = categoryObj ? categoryObj.name : '';
    const trendingBadge = article.isTrending
        ? '<div class="trending-badge">📈 TRENDING</div>'
        : '';

    return '<a href="' + article.link+ '" class="article-card" >' +
        '<div class="article-image-container">' +
        '<img src="' + article.image + '" alt="' + article.title + '" class="article-image">' +
        trendingBadge +
        '<div class="category-badge">' + categoryName + '</div>' +
        '</div>' +
        '<div class="article-content">' +
        '<h3 class="article-title">' + article.title + '</h3>' +
        '<p class="article-summary">' + article.summary + '</p>' +
        '<div class="article-meta">' +
        '<span>' + article.date + '</span>' +
        '<span>👁️ ' + article.views.toLocaleString('ko-KR') + '</span>' +
        '</div>' +
        '</div>' +
        '</a>';
}

// ========== 통계 업데이트 ==========
function updateStats() {
    const totalArticlesEl = document.getElementById('totalArticles');
    const trendingCountEl = document.getElementById('trendingCount');
    const totalViewsEl = document.getElementById('totalViews');

    if (totalArticlesEl) {
        totalArticlesEl.textContent = state.articles.length;
    }

    if (trendingCountEl) {
        const trendingCount = state.articles.filter(function(a) {
            return a.isTrending;
        }).length;
        trendingCountEl.textContent = trendingCount;
    }

    if (totalViewsEl) {
        const totalViews = state.articles.reduce(function(sum, a) {
            return sum + a.views;
        }, 0);
        totalViewsEl.textContent = totalViews.toLocaleString('ko-KR');
    }
}

// ========== 관심분야 관련 함수 ==========
function renderInterestOptions() {
    const container = document.getElementById('interestSelectList');
    if (!container) return;

    container.innerHTML = categories
        .filter(function(cat) { return cat.id !== 'all'; })
        .map(function(cat) {
            const selectedClass = state.userInterests.includes(cat.id) ? 'selected' : '';
            return '<div class="interest-option ' + selectedClass + '" onclick="toggleInterest(\'' + cat.id + '\')">' +
                '<div class="interest-option-content">' +
                '<span class="interest-icon">' + cat.icon + '</span>' +
                '<span class="interest-name">' + cat.name + '</span>' +
                '</div>' +
                '<span class="check-icon">✓</span>' +
                '</div>';
        }).join('');
}

function updateInterestList() {
    const container = document.getElementById('interestList');
    if (!container) return;

    if (state.userInterests.length === 0) {
        container.innerHTML = '<div class="empty-state">관심 분야를 선택해주세요</div>';
    } else {
        container.innerHTML = categories
            .filter(function(cat) {
                return state.userInterests.includes(cat.id);
            })
            .map(function(cat) {
                return '<div class="interest-item">' +
                    '<span>' + cat.icon + '</span>' +
                    '<span>' + cat.name + '</span>' +
                    '</div>';
            }).join('');
    }
}

function toggleInterest(categoryId) {
    const index = state.userInterests.indexOf(categoryId);
    if (index > -1) {
        state.userInterests.splice(index, 1);
    } else {
        state.userInterests.push(categoryId);
    }
    renderInterestOptions();
}

// ========== 로그인 모달 ==========
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function handleLogin() {
    // TODO: API 연동
    // const email = document.getElementById('emailInput').value;
    // const password = document.getElementById('passwordInput').value;
    //
    // fetch('/api/auth/login', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ email, password })
    // })
    // .then(response => response.json())
    // .then(data => {
    //     if (data.success) {
    //         // 로그인 성공 처리
    //     }
    // });

    state.isLoggedIn = true;

    const loginBtn = document.getElementById('loginBtn');
    const userProfile = document.getElementById('userProfile');
    const promoCard = document.getElementById('promoCard');

    if (loginBtn) loginBtn.style.display = 'none';
    if (userProfile) userProfile.classList.add('active');
    if (promoCard) promoCard.style.display = 'none';

    closeLoginModal();
    alert('로그인되었습니다!');
}

// ========== 관심분야 모달 ==========
function openInterestModal() {
    const modal = document.getElementById('interestModal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeInterestModal() {
    const modal = document.getElementById('interestModal');
    if (modal) {
        modal.classList.remove('active');
    }
}
async function searchNews() {
       const res = await fetch(`http://localhost:3000/naver?q=${encodeURIComponent("연애")}`);
  const data = await res.json();
  console.log(data)
}
function saveInterests() {
    // TODO: API 연동
    // fetch('/api/user/interests', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ interests: state.userInterests })
    // })
    // .then(response => response.json())
    // .then(data => {
    //     console.log('관심분야 저장 완료:', data);
    // });

    updateInterestList();
    closeInterestModal();
    alert('관심 분야가 저장되었습니다!');
}

// ========== 모달 외부 클릭 시 닫기 ==========
window.addEventListener('click', function(e) {
    const loginModal = document.getElementById('loginModal');
    const interestModal = document.getElementById('interestModal');

    if (e.target === loginModal) {
        closeLoginModal();
    }
    if (e.target === interestModal) {
        closeInterestModal();
    }
});

// ========== 검색 기능 (추가 기능) ==========
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            console.log('검색어:', query);
            // TODO: 검색 기능 구현
            // if (query.length > 0) {
            //     const filtered = state.articles.filter(article =>
            //         article.title.toLowerCase().includes(query) ||
            //         article.summary.toLowerCase().includes(query)
            //     );
            //     // 검색 결과 렌더링
            // }
        });
    }
});

// ========== 페이지 로드 완료 시 초기화 ==========
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}