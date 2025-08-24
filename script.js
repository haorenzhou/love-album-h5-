// 纪念册数据
const albumData = [
    {
        time: "2024年11月10日",
        title: "多年后的再次相遇",
        location: "羲和雅苑烤鸭坊（顾提港店）",
        copy: "那天的阳光正好，从高高的玻璃穹顶和落地窗洒进来，把餐桌和墙上的彩绘都染得格外明亮。你笑着夹着菜，我一边说着话，一边忍不住看你。筷子在半空停顿时，我们的目光一次次相遇，带着久违的温柔和心动。那一刻，时间像被谁轻轻按下了慢放键，只留下你眼里的光。",
        image: "画册/1.多年后的再次相遇.png"
    },
    {
        time: "2025年2月2日",
        title: "告白",
        location: "徐汇滨江",
        copy: "那一晚，黄浦江静静流淌，天边还零星挂着几颗星。江边只有我们两个人，四周静得出奇。我记得自己当时很紧张，却还是鼓起勇气张开双臂，把你拥进怀里。江风吹乱了你的发丝，你抬头看着我，眼神里有惊喜，也有温柔的回应。就在那一瞬间，我们的心终于贴近了。夜空与江水，都成了见证人，把这一幕悄悄镌刻在时间里。",
        image: "画册/2.告白.png"
    },
    {
        time: "2025年2月15日",
        title: "调酒",
        location: "国门智慧城",
        copy: "那天屋子里暖洋洋的，桌面上乱糟糟地摆满了调酒工具、玻璃杯、冰块，还有被切开的柠檬。你俯身看着杯中正在冒泡的莫斯科骡子，笑意怎么都藏不住，眼神里就像在看一场小小的魔法实验。空气里弥漫的，不只是酒香和气泡声，而是那份新鲜、轻快、还有甜得发烫的心跳。",
        image: "画册/3.调酒.png"
    },
    {
        time: "2025年3月15日",
        title: "牵着红气球的女孩",
        location: "天津民园广场",
        copy: "初春的广场还有些微凉，孩子们奔跑，街头艺人吹着小号，旧式拱廊与高楼在远处交织。你穿着浅色开衫，手里牵着一只鲜红的气球，在灰白的背景里格外耀眼。你笑着轻轻靠向我，我搂着你的肩膀，心里满是骄傲与幸福。那一刻，周围的喧闹都消失，只剩下你的笑容和春日的阳光。",
        image: "画册/3.牵着红气球的女孩.png"
    },
    {
        time: "2025年4月6日",
        title: "湖边骑行",
        location: "青山湖",
        copy: "春日的青山湖波光粼粼，岸边的柳枝抽出嫩芽，在风里轻轻摇曳。我们并肩骑行在宽阔的湖边小路上，风吹乱了你的发丝，也掀起了我的衣角。时而竞速，时而打趣，笑声在湖水与青山间回荡。天空湛蓝，白鹭掠过水面，仿佛也加入了这场属于我们的自由游戏。",
        image: "画册/4.湖边骑行.png"
    },
    {
        time: "2025年5月1日 - 6日",
        title: "西游记",
        location: "河西走廊·平山湖大峡谷",
        copy: "初夏的阳光洒在峡谷间，赤红的砂岩层层叠叠，狭长的步道蜿蜒在山壁上，脚下石子轻响。你戴着墨镜，发丝在风里飞扬；我背着包，手里拿着地图和水瓶，身边还跟着一架小小的无人机。我们像探险家一样，天地辽阔，我们的身影在这片红色大地上渺小，却紧紧连在一起，充满勇气与默契。",
        image: "画册/5.西游记.png"
    },
    {
        time: "2025年6月1日",
        title: "对弈",
        location: "桌游店",
        copy: "夏初的午后，桌游店里热闹温馨。我们在桌面上摆开《战争之匣》，像是缩小的战场。你前倾思索，我托腮权衡，眼神交锋间仿佛真在对垒。周围的喧闹渐渐退去，只剩棋子落下的'咔哒'声。那一局之后，我们又下了好几盘，而我也发现——宝贝，你真的越来越厉害了。",
        image: "画册/6.对弈.png"
    },
    {
        time: "2025年7月20日",
        title: "爬长城",
        location: "水关长城",
        copy: "清晨的长城被薄雾笼罩，空气清凉湿润。蜿蜒的城墙像巨龙卧在翠绿群山之间，雾气时散时聚，远山若隐若现。我们并肩登上高处，站在斑驳的石砖上眺望远方。晨风吹起你的发丝，我伸手替你压下帽檐。脚下的古老城砖诉说着岁月的厚重，而那一刻，我们在古老与永恒之间，留下了属于彼此的年轻印记。",
        image: "画册/7.爬长城.png"
    }
];

// 页面状态管理
let currentPageIndex = 0;
let isTransitioning = false;

// DOM 元素
const homePage = document.getElementById('homePage');
const albumPage = document.getElementById('albumPage');
const endingPage = document.getElementById('endingPage');
const startBtn = document.getElementById('startBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentImage = document.getElementById('currentImage');
const currentTime = document.getElementById('currentTime');
const currentTitle = document.getElementById('currentTitle');
const currentLocation = document.getElementById('currentLocation');
const currentCopy = document.getElementById('currentCopy');
const currentPageNum = document.getElementById('currentPageNum');
const heartIcon = document.getElementById('heartIcon');

// 音乐播放器元素
const musicPlayer = document.getElementById('musicPlayer');
const musicToggle = document.getElementById('musicToggle');
const volumeSlider = document.getElementById('volumeSlider');
const bgMusic = document.getElementById('bgMusic');

// 页面切换函数
function showPage(pageElement) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    pageElement.classList.add('active');
}

// 更新纪念册内容
function updateAlbumContent() {
    const currentData = albumData[currentPageIndex];
    
    currentImage.src = currentData.image;
    currentTime.textContent = currentData.time;
    currentTitle.textContent = currentData.title;
    currentLocation.textContent = currentData.location;
    currentCopy.textContent = currentData.copy;
    currentPageNum.textContent = currentPageIndex + 1;
    
    // 更新导航按钮状态
    // 上一页：第一页时禁用
    prevBtn.disabled = currentPageIndex === 0;
    // 下一页：最后一张图片时仍然可用（用于进入结尾页面）
    nextBtn.disabled = false;
    
    console.log('更新内容完成，当前索引:', currentPageIndex, '按钮状态 - 上一页:', prevBtn.disabled, '下一页:', nextBtn.disabled);
}

// 翻页函数
function goToPage(pageIndex) {
    if (isTransitioning || pageIndex < 0 || pageIndex >= albumData.length) {
        return;
    }
    
    isTransitioning = true;
    
    // 添加翻页动画类
    albumPage.classList.add('page-flip-exit');
    
    setTimeout(() => {
        currentPageIndex = pageIndex;
        updateAlbumContent();
        
        // 移除退出动画类，添加进入动画类
        albumPage.classList.remove('page-flip-exit');
        albumPage.classList.add('page-flip-enter');
        
        setTimeout(() => {
            albumPage.classList.remove('page-flip-enter');
            isTransitioning = false;
        }, 800);
    }, 400);
}

// 下一页
function nextPage() {
    console.log('=== 下一页函数被调用 ===');
    console.log('当前页面索引:', currentPageIndex, '总页数:', albumData.length);
    console.log('判断条件:', currentPageIndex, '<', albumData.length - 1, '=', currentPageIndex < albumData.length - 1);
    
    if (currentPageIndex < albumData.length - 1) {
        console.log('继续翻页到下一页');
        goToPage(currentPageIndex + 1);
    } else {
        console.log('到达最后一页，显示结尾页面');
        // 到达最后一页，显示结尾页面
        showEndingPage();
    }
}

// 显示结尾页面
function showEndingPage() {
    console.log('开始显示结尾页面');
    
    // 先隐藏纪念册页面
    albumPage.classList.remove('active');
    console.log('隐藏纪念册页面');
    
    // 显示结尾页面
    showPage(endingPage);
    console.log('显示结尾页面');
    
    // 重置心形图标的动画状态
    heartIcon.style.animation = 'none';
    
    // 延迟一下再开始淡入动画
    setTimeout(() => {
        console.log('开始结尾页面动画');
        // 触发结尾页面的淡入动画
        const endingElements = endingPage.querySelectorAll('.ending-text p, .heart-icon');
        endingElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('animate-in');
                console.log('添加动画类到元素:', index);
            }, index * 200);
        });
    }, 300);
}

// 从结尾页面返回纪念册
function returnToAlbum() {
    endingPage.classList.remove('active');
    showPage(albumPage);
    currentPageIndex = 0;
    updateAlbumContent();
}

// 上一页
function prevPage() {
    if (currentPageIndex > 0) {
        goToPage(currentPageIndex - 1);
    }
}

// 开始按钮点击事件
startBtn.addEventListener('click', () => {
    showPage(albumPage);
    currentPageIndex = 0;
    updateAlbumContent();
});

// 导航按钮事件
prevBtn.addEventListener('click', prevPage);
nextBtn.addEventListener('click', nextPage);

// 键盘导航
document.addEventListener('keydown', (e) => {
    if (albumPage.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            prevPage();
        } else if (e.key === 'ArrowRight') {
            nextPage();
        }
    } else if (endingPage.classList.contains('active')) {
        // 在结尾页面时，按任意键返回纪念册
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowLeft') {
            returnToAlbum();
        }
    }
});

// 触摸滑动支持
let touchStartX = 0;
let touchEndX = 0;

albumPage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

albumPage.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

// 结尾页面触摸事件
endingPage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

endingPage.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleEndingSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 向左滑动，下一页
            nextPage();
        } else {
            // 向右滑动，上一页
            prevPage();
        }
    }
}

function handleEndingSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 向左滑动，返回纪念册
            returnToAlbum();
        }
    }
}

// 心形图标点击事件
heartIcon.addEventListener('click', () => {
    // 重置动画
    heartIcon.style.animation = 'none';
    
    // 添加跳动动画
    setTimeout(() => {
        heartIcon.style.animation = 'heartBeat 0.6s ease-in-out';
    }, 10);
    
    // 添加点击反馈
    heartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        heartIcon.style.transform = 'scale(1)';
    }, 150);
});

// 结尾页面点击事件 - 点击任意位置返回纪念册
endingPage.addEventListener('click', (e) => {
    // 如果点击的不是心形图标，则返回纪念册
    if (e.target !== heartIcon && !heartIcon.contains(e.target)) {
        returnToAlbum();
    }
});

// 图片加载错误处理
currentImage.addEventListener('error', function() {
    this.style.display = 'none';
    const errorDiv = document.createElement('div');
    errorDiv.className = 'image-error';
    errorDiv.innerHTML = '<p>图片加载失败</p>';
    errorDiv.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.1);
        border-radius: 20px;
        color: #718096;
        font-size: 1rem;
    `;
    this.parentNode.appendChild(errorDiv);
});

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', () => {
    // 预加载所有图片
    albumData.forEach(item => {
        const img = new Image();
        img.src = item.image;
    });
    
    // 添加页面加载动画
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // 初始化音乐播放器
    initMusicPlayer();
});

// 音乐播放器初始化
function initMusicPlayer() {
    // 设置初始音量
    bgMusic.volume = volumeSlider.value / 100;
    
    // 音乐播放/暂停控制
    musicToggle.addEventListener('click', toggleMusic);
    
    // 音量控制
    volumeSlider.addEventListener('input', updateVolume);
    
    // 音乐播放状态变化监听
    bgMusic.addEventListener('play', () => {
        musicToggle.classList.add('playing');
        musicToggle.querySelector('.music-icon').textContent = '⏸️';
    });
    
    bgMusic.addEventListener('pause', () => {
        musicToggle.classList.remove('playing');
        musicToggle.querySelector('.music-icon').textContent = '🎵';
    });
    
    // 音乐加载错误处理
    bgMusic.addEventListener('error', (e) => {
        console.log('音乐加载失败:', e);
        musicPlayer.style.display = 'none';
    });
    
    // 用户首次交互时自动播放音乐
    document.addEventListener('click', function startMusicOnFirstInteraction() {
        if (bgMusic.paused) {
            bgMusic.play().catch(e => {
                console.log('自动播放失败:', e);
            });
        }
        document.removeEventListener('click', startMusicOnFirstInteraction);
    }, { once: true });
}

// 切换音乐播放/暂停
function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play().catch(e => {
            console.log('播放失败:', e);
        });
    } else {
        bgMusic.pause();
    }
}

// 更新音量
function updateVolume() {
    bgMusic.volume = volumeSlider.value / 100;
}

// 添加页面切换的平滑过渡
document.body.style.transition = 'opacity 0.5s ease-in-out';
document.body.style.opacity = '0';
