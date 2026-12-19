/* ==========================================================================
   YPIMC — Shared Interactive Logic (Navigation, Countdown, Modals, Guides)
   ========================================================================== */

const YPIMC_VIDEOS = {
    GZqicEcCrY0: {
        id: 'GZqicEcCrY0',
        meta: '2026 / 11 / 07 發布 • 概念預告',
        title: '《YPIMC LIVE》氛圍概念展示',
        poster: 'https://img.youtube.com/vi/GZqicEcCrY0/maxresdefault.jpg',
        fallback: 'https://img.youtube.com/vi/GZqicEcCrY0/hqdefault.jpg',
        externalUrl: 'https://www.youtube.com/watch?v=GZqicEcCrY0',
        otherId: 'FOpiZEy4mGs',
        switchLabel: '切換至紀錄片'
    },
    FOpiZEy4mGs: {
        id: 'FOpiZEy4mGs',
        meta: '2026 / 03 / 15 發布 • 官方紀錄片',
        title: '《延平建造之路》紀錄片',
        poster: 'https://img.youtube.com/vi/FOpiZEy4mGs/hqdefault.jpg',
        fallback: 'images/2.png',
        externalUrl: 'https://www.youtube.com/watch?v=FOpiZEy4mGs',
        otherId: 'GZqicEcCrY0',
        switchLabel: '切換至概念片'
    }
};

const YPIMC_SCREENSHOTS = [
    {
        src: 'images/1.png',
        tag: '建國南路正門',
        title: '暮色正門校舍',
        desc: '夕陽餘暉灑落建國南路街口，垂直「延平中學」金字校徽與紅綠燈路口完整重現。'
    },
    {
        src: 'images/2.png',
        tag: '教學大樓立面',
        title: '進英樓與昭陽樓',
        desc: '交錯的白色水平飾帶與墨綠磁磚立面，精準還原雙棟教學大樓的建築語彙。'
    },
    {
        src: 'images/3.png',
        tag: '校園周邊街景',
        title: '轉角街廓與林蔭',
        desc: '從斑馬線望向校舍轉角，白牆綠磚與茂密行道樹勾勒出熟悉的上下學風景。'
    },
    {
        src: 'images/4.png',
        tag: '校園運動場域',
        title: '操場與中庭全景',
        desc: '俯瞰紅色跑道與藍黃配色雙籃球場，四面教學大樓環抱的校園核心。'
    }
];

const YPIMC_NEWS_ARTICLES = {
    launch2027: {
        tag: '開服預告',
        tagColor: 'emerald',
        date: '2027 / 06 預定',
        title: '《YPIMC LIVE》伺服器將於 2027 年 6 月盛大開放',
        cover: 'images/4.png',
        videoId: null,
        paragraphs: [
            '歷時數月實地丈量與超過二十萬顆方塊的精雕細琢，《YPIMC LIVE》延平中學 1:1 虛擬校園伺服器預計將於 2027 年 6 月前後正式對外開放！',
            '無論你是延平在校生、準新生、畢業校友，或是喜愛 Minecraft 建築工藝的玩家，屆時都能透過 Minecraft Java 版連線踏入熟悉的建國南路校門，與好友在操場、走廊與教室間重溫青春記憶。',
            '團隊目前正持續規劃最適合校園漫遊與社群互動的遊玩機制，在完整守護建築細節的同時帶來豐富彩蛋。詳細版本號與正式連線位址將於開服前夕於官方 Instagram (@ypimc.official) 與網站同步公開。'
        ]
    },
    concept2026: {
        tag: '概念預告',
        tagColor: 'amber',
        date: '2026 / 11 / 07',
        title: '發布《YPIMC LIVE》氛圍概念展示影片',
        cover: 'https://img.youtube.com/vi/GZqicEcCrY0/maxresdefault.jpg',
        videoId: 'GZqicEcCrY0',
        paragraphs: [
            '2026 年 11 月 7 日，團隊正式公開《YPIMC LIVE》氛圍概念展示影片，首次以電影級光影鏡頭帶領觀眾穿梭黃昏時分的建國南路街口、教學大樓走廊與中庭操場。',
            '透過柔和的暮色渲染與環境音效，概念片呈現出「記憶或許會隨時間褪色，但在這裡每一塊磚瓦都永恆不朽」的核心理念，展現虛擬校園不只是靜態模型，更是一座等待眾人齊聚的鮮活場域。'
        ]
    },
    seasonal2026: {
        tag: '持續更新',
        tagColor: 'blue',
        date: '2026 / 09 企劃公開',
        title: '四季校園企劃：校慶、聖誕晚會與節慶限時裝飾',
        cover: 'images/3.png',
        videoId: null,
        paragraphs: [
            '1:1 主體校舍全面竣工只是 YPIMC 的起點！為了讓每次回到校園的玩家都有耳目一新的驚喜，團隊特別啟動「四季校園」動態內容更新計畫。',
            '配合延平中學最具代表性的校園節日——包含年度校慶園遊會、冬季聖誕晚會與畢業季等重要時刻，伺服器將推出限時主題佈景、校園角落彩蛋與節慶燈飾，讓數位校園與真實校園同步呼吸。'
        ]
    },
    doc2026: {
        tag: '官方紀錄片',
        tagColor: 'amber',
        date: '2026 / 03 / 15',
        title: '發佈《延平建造之路》官方建造紀錄片',
        cover: 'images/2.png',
        videoId: 'FOpiZEy4mGs',
        paragraphs: [
            '二十多萬顆方塊是如何從零開始堆砌成整座延平校園？《延平建造之路》紀錄片完整記錄了團隊從實地拍照考據、比例尺換算、立面磁磚配色測試到整棟大樓封頂的幕後歷程。',
            '從建國南路正門標誌性的垂直金字校徽，到進英樓、昭陽樓交錯的白色水平飾帶與墨綠磁磚，每一處轉角都經過反覆比對與修正，只為還原延平人腦海中最真實的畫面。'
        ]
    },
    reveal2025: {
        tag: '里程碑',
        tagColor: 'coral',
        date: '2025 / 12 / 06',
        title: '首次對外公開 YPIMC 延平虛擬校園計畫內容',
        cover: 'images/2.png',
        videoId: null,
        paragraphs: [
            '經過兩個多月的初期籌備與核心校舍試建，YPIMC 團隊於 2025 年 12 月 6 日首度向社群公開「延平中學 1:1 虛擬校園計畫」的願景與首批開發畫面。',
            '計畫公開後獲得許多在校同學與校友的熱烈迴響，也確立了以《YPIMC LIVE》多人連線伺服器作為最終呈現形式的長期目標。'
        ]
    },
    founded2025: {
        tag: '里程碑',
        tagColor: 'emerald',
        date: '2025 / 09 / 26',
        title: 'YPIMC 計畫正式立案啟動',
        cover: 'images/1.png',
        videoId: null,
        paragraphs: [
            '2025 年 9 月 26 日，YPIMC 計畫正式立案。一切源於一個單純卻熱血的念頭：用 Minecraft 方塊將承載無數青春歲月的延平中學校園 1:1 永久保存下來。',
            '團隊在此階段完成了全校平面圖測繪、方塊比例基準制定（1 方塊 = 1 公尺實地尺度調校）與建材色票系統，為後續二十萬方塊工程打下堅實基礎。'
        ]
    }
};

const YPIMC_GUIDES_DATA = {
    gate: {
        colorClass: 'guide-tile-amber',
        eyebrow: 'YPIMC CAMPUS GUIDE • 建築導覽 01',
        title: '建國南路正門與街廓',
        shotIndex: 0,
        caption: '01 / 04 • 暮色正門校舍實機光影截圖（點擊放大）',
        paragraphs: [
            '踏入《YPIMC LIVE》的第一站，正是每位延平人再熟悉不過的建國南路正門街口。團隊連同校門前方的紅綠燈號誌、斑馬線標線、人行道綠帶與行道樹皆一併納入 1:1 重建範圍。',
            '抬頭仰望高聳的主校舍外牆，垂直排列的「延平中學」金色字樣與頂部校徽在黃昏光影下熠熠生輝，一秒喚醒上下學穿越校門的記憶。'
        ],
        specs: [
            ['建築區域', '建國南路一段正門及周邊街口'],
            ['標誌細節', '垂直金字校名、校徽、路口號誌與騎樓入口'],
            ['目前狀態', '100% 竣工（含光影材質調校）']
        ]
    },
    buildings: {
        colorClass: 'guide-tile-emerald',
        eyebrow: 'YPIMC CAMPUS GUIDE • 建築導覽 02',
        title: '進英樓與昭陽樓雙棟校舍',
        shotIndex: 1,
        caption: '02 / 04 • 進英樓與昭陽樓立面細節（點擊放大）',
        paragraphs: [
            '進英樓與昭陽樓構成了延平校園最具辨識度的現代建築天際線。雙棟大樓之間以空中連通廊道銜接，外牆呈現俐落的水平白色飾帶與深淺墨綠磁磚交錯語彙。',
            '為了在方塊尺度中重現圓弧轉角與長條窗帶的韻律感，團隊運用多種深色海磷石、石英與染色玻璃層層堆疊，並還原教室內部課桌椅與走廊動線。'
        ],
        specs: [
            ['核心樓棟', '進英樓、昭陽樓及空中連通廊道'],
            ['立面工藝', '白色水平飾帶 + 墨綠磁磚漸層方塊配置'],
            ['內部空間', '走廊護欄、窗框採光與教室課桌椅配置']
        ]
    },
    courtyard: {
        colorClass: 'guide-tile-sky',
        eyebrow: 'YPIMC CAMPUS GUIDE • 建築導覽 03',
        title: '操場跑道與雙籃球場',
        shotIndex: 3,
        caption: '04 / 04 • 操場與中庭全景俯瞰（點擊放大）',
        paragraphs: [
            '被四面教學大樓環抱的中庭運動場，是體育課、朝會與放學打球的核心舞台。場域中央精準繪製了藍黃配色的雙並排籃球場標線、透明籃板與球架。',
            '外圍環繞磚紅色 PU 跑道與綠茵鋪面，無論從一樓走廊平視或從高樓層教室俯瞰，都能感受開闊寫實的校園空間感。'
        ],
        specs: [
            ['運動設施', '磚紅環形跑道、藍黃雙籃球場、司令台周邊'],
            ['空間特色', '四面校舍環抱的經典都會校園中庭格局'],
            ['推薦視角', '高樓層走廊俯瞰全景與球場中央第一人稱視角']
        ]
    },
    streetscape: {
        colorClass: 'guide-tile-teal',
        eyebrow: 'YPIMC CAMPUS GUIDE • 建築導覽 04',
        title: '轉角街廓與林蔭步道',
        shotIndex: 2,
        caption: '03 / 04 • 轉角街廓與林蔭實景（點擊放大）',
        paragraphs: [
            '除了校園圍牆內的建築，團隊也特別延伸打造了校舍轉角處的人行步道、通透綠圍籬與茂密行道樹群，營造完整的街區沉浸感。',
            '透過樹冠枝葉的自然錯落與陽光穿過樹梢投射在白牆綠磚上的斑駁陰影，重現每天早晨踏過斑馬線走進校園的日常風景。'
        ],
        specs: [
            ['景觀重點', '轉角折線立面、通透圍欄、手工塑形行道樹'],
            ['氛圍營造', '全時段自然日照與黃昏暮色光影相容'],
            ['完成進度', '街廓外圍景觀 100% 完工']
        ]
    },
    craftsmanship: {
        colorClass: 'guide-tile-orange',
        eyebrow: 'YPIMC CAMPUS GUIDE • 工程規模',
        title: '二十萬方塊與 1:1 實地丈量',
        shotIndex: 1,
        caption: '超過 200,000+ 顆方塊實地考據堆疊',
        paragraphs: [
            'YPIMC 堅持「實地丈量、比例精準」的建築工藝。團隊歷時數月進行現場攝影記錄、衛星圖尺寸比對與樓層高度換算，總計投入超過 200,000 顆方塊完成主體結構。',
            '從一塊校門磁磚的色澤到走廊欄杆的間距，不依賴粗糙的自動轉檔，而是由團隊親手打磨每一處細節，確保建築比例與真實體驗一致。'
        ],
        specs: [
            ['總方塊規模', '200,000+ 顆精準配置方塊'],
            ['還原比例', '1:1 真實校園空間比例'],
            ['主體竣工率', '100% 主體校舍完工（持續進行細節與節慶打磨）']
        ]
    },
    seasons: {
        colorClass: 'guide-tile-coral',
        eyebrow: 'YPIMC CAMPUS GUIDE • 動態企劃',
        title: '四季校園與節慶限時彩蛋',
        shotIndex: 0,
        caption: '隨校園節日變換的限時主題裝飾',
        paragraphs: [
            '建築完工並非終點，而是數位校園生命的開始。團隊規劃了豐富的「節慶限時裝飾」更新機制，讓《YPIMC LIVE》隨著季節展現不同風貌。',
            '在延平校慶、聖誕晚會、新年與畢業季等特別活動期間，校園將換上專屬主題佈置與隱藏互動彩蛋，值得玩家在不同時節反覆回訪探索。'
        ],
        specs: [
            ['重點節日', '延平校慶、聖誕晚會、畢業季特別佈景'],
            ['更新內容', '限時場景裝飾、主題燈光與校園角落彩蛋'],
            ['最新狀態', '團隊持續製作節慶主題資產中']
        ]
    },
    connection: {
        colorClass: 'guide-tile-blue',
        eyebrow: 'YPIMC CAMPUS GUIDE • 連線指南',
        title: '版本需求與 2027 開服連線',
        shotIndex: 3,
        caption: '預計 2027 年 6 月於 Minecraft Java 版開放連線',
        paragraphs: [
            '《YPIMC LIVE》伺服器預計於 2027 年 6 月前後正式對外開放。開放對象不限於延平在校生或畢業校友——所有準新生以及對 Minecraft 寫實校園建築有興趣的玩家皆歡迎免費進入參觀！',
            '伺服器預計採用電腦版 Minecraft Java Edition 架設，確切支援版本號、推薦光影資源包與正式連線 IP 位址將於開服前夕在官網與官方 IG 公布。'
        ],
        specs: [
            ['預計開服時間', '2027 年 6 月'],
            ['支援平台', 'Minecraft Java 版（PC / Mac）'],
            ['開放對象', '在校生、準新生、校友與所有 Minecraft 玩家']
        ]
    },
    gameplay: {
        colorClass: 'guide-tile-lime',
        eyebrow: 'YPIMC CAMPUS GUIDE • 遊玩機制',
        title: '互動規範與校園保護機制',
        shotIndex: 2,
        caption: '兼顧建築保存與趣味互動的伺服器體驗',
        paragraphs: [
            '許多玩家好奇：「進到伺服器後可以自由破壞或蓋方塊嗎？」為了完整守護二十多萬顆方塊砌成的 1:1 校園主體，校園核心區域將設有完善的建築保護機制，避免惡意破壞。',
            '與此同時，團隊正在構思最適合校園場景的趣味互動、打卡導覽與社群活動玩法，讓大家不僅能自由漫步拍照，也能在虛擬延平創造全新的共同回憶！'
        ],
        specs: [
            ['建築保護', '核心校舍全程防破壞保護，確保 1:1 景觀完整'],
            ['互動規劃', '校園探索彩蛋、節慶活動與多人相聚互動開發中'],
            ['社群公告', '最新玩法將陸續發表於「開發日誌」分頁']
        ]
    },
    manifesto: {
        colorClass: 'guide-tile-cream',
        eyebrow: 'YPIMC CAMPUS GUIDE • 核心宣言',
        title: '計畫緣起：群起喝采之地',
        shotIndex: 0,
        caption: '重塑延平。每一塊磚瓦都永恆不朽。',
        paragraphs: [
            '「記憶或許會隨時間褪色，但在這裡，每一塊磚瓦都永恆不朽。」——這是 YPIMC 延平中學虛擬校園計畫自 2025 年 9 月立案以來始終不變的初心。',
            '無論畢業多年後想回母校走走，或是放學後想和同學在線上校園相聚，《YPIMC LIVE》都將成為跨越時間與距離、屬於所有延平人的群起喝采之地。'
        ],
        specs: [
            ['計畫全稱', 'YPIMC 延平中學虛擬校園計畫'],
            ['立案日期', '2025 年 9 月 26 日'],
            ['官方社群', 'Instagram @ypimc.official & 官方 YouTube']
        ]
    }
};

/* --------------------------------------------------------------------------
   1. Inject Shared Modals (Theater Video, Lightbox, Article Reader, Toast)
   -------------------------------------------------------------------------- */
function ensureSharedOverlays() {
    if (document.getElementById('ypimc-shared-overlays')) return;

    const wrapper = document.createElement('div');
    wrapper.id = 'ypimc-shared-overlays';
    wrapper.innerHTML = `
        <!-- Right-Edge Sticky Blue Trailer Tab -->
        <button type="button" class="edge-trailer-tab" id="edge-trailer-btn" onclick="openTheaterModal('GZqicEcCrY0')" aria-label="觀看概念預告片">
            觀看預告片
        </button>

        <!-- Origin Realms Bottom-Left Toast -->
        <div id="or-toast" class="or-toast" role="status" aria-live="polite">
            <div>
                <div class="or-toast-title" id="or-toast-title">已複製預告位址 PLAY.YPIMC.NET</div>
                <div class="or-toast-sub" id="or-toast-sub">《YPIMC LIVE》將於 2027 年 6 月正式開放連線！</div>
            </div>
        </div>

        <!-- Theater Video Modal -->
        <div id="theater-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-video-title">
            <div class="theater-dialog">
                <div class="theater-header">
                    <div>
                        <div id="modal-video-date" class="theater-meta">2026 / 11 / 07 發布 • 概念預告</div>
                        <h3 id="modal-video-title" class="theater-title">《YPIMC LIVE》氛圍概念展示</h3>
                    </div>
                    <div class="theater-actions">
                        <button type="button" id="modal-switch-btn" class="modal-pill-btn" onclick="toggleModalVideo()">
                            切換至紀錄片
                        </button>
                        <a id="modal-external-link" href="https://www.youtube.com/watch?v=GZqicEcCrY0" target="_blank" rel="noopener noreferrer" class="modal-pill-btn primary">
                            YouTube 開啟 ↗
                        </a>
                        <button type="button" id="modal-close-btn" class="modal-close-circle" onclick="closeTheaterModal()" aria-label="關閉影片">
                            ✕
                        </button>
                    </div>
                </div>
                <div class="theater-video-box">
                    <iframe id="theater-video-iframe" src="" title="YPIMC 官方影片播放器" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                </div>
            </div>
        </div>

        <!-- News Article Reader Modal -->
        <div id="article-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="article-modal-title">
            <div class="article-dialog">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1.1rem;">
                    <div class="post-meta-line" style="margin-bottom:0;">
                        <span id="article-modal-tag" class="meta-tag amber">UPDATE</span>
                        <span style="color:#52525b;">•</span>
                        <span id="article-modal-date" class="meta-date">2026 / 11 / 07</span>
                    </div>
                    <button type="button" class="modal-close-circle" onclick="closeNewsArticle()" aria-label="關閉文章">✕</button>
                </div>
                <img id="article-modal-cover" class="article-dialog-cover" src="images/1.png" alt="">
                <h2 id="article-modal-title">文章標題</h2>
                <div id="article-modal-body" class="article-dialog-body"></div>
                <div id="article-modal-cta" style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap;"></div>
            </div>
        </div>

        <!-- Fullscreen Screenshot Lightbox -->
        <div id="screenshot-lightbox" class="lightbox-backdrop" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
            <div class="lightbox-top">
                <div style="display:inline-flex;align-items:center;gap:0.65rem;padding:0.45rem 0.95rem;border-radius:8px;background:rgba(255,255,255,0.09);">
                    <span id="lightbox-counter" style="font-weight:900;color:var(--or-amber);font-size:0.85rem;">01 / 04</span>
                    <span style="color:rgba(255,255,255,0.25);">|</span>
                    <span id="lightbox-tag" style="font-size:0.84rem;font-weight:700;">建國南路正門</span>
                </div>
                <button type="button" class="modal-close-circle" onclick="closeScreenshotLightbox()" aria-label="關閉全螢幕預覽">✕</button>
            </div>

            <div class="lightbox-stage">
                <button type="button" class="lightbox-nav-btn prev" onclick="stepLightbox(-1)" aria-label="上一張">
                    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
                </button>
                <img id="lightbox-image" src="images/1.png" alt="">
                <button type="button" class="lightbox-nav-btn next" onclick="stepLightbox(1)" aria-label="下一張">
                    <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
                </button>
            </div>

            <div class="lightbox-bottom">
                <div>
                    <h3 id="lightbox-title" style="font-size:1.35rem;font-weight:900;margin-bottom:0.2rem;">暮色正門校舍</h3>
                    <p id="lightbox-desc" style="font-size:0.92rem;color:var(--text-muted);max-width:680px;"></p>
                </div>
                <div class="lightbox-dots">
                    <button type="button" class="lb-dot is-active" onclick="openScreenshotLightbox(0)" aria-label="截圖 1"></button>
                    <button type="button" class="lb-dot" onclick="openScreenshotLightbox(1)" aria-label="截圖 2"></button>
                    <button type="button" class="lb-dot" onclick="openScreenshotLightbox(2)" aria-label="截圖 3"></button>
                    <button type="button" class="lb-dot" onclick="openScreenshotLightbox(3)" aria-label="截圖 4"></button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(wrapper);

    document.getElementById('theater-modal').addEventListener('click', (e) => {
        if (e.target.id === 'theater-modal') closeTheaterModal();
    });
    document.getElementById('article-modal').addEventListener('click', (e) => {
        if (e.target.id === 'article-modal') closeNewsArticle();
    });
    document.getElementById('screenshot-lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'screenshot-lightbox' || e.target.classList.contains('lightbox-stage')) {
            closeScreenshotLightbox();
        }
    });
}

/* --------------------------------------------------------------------------
   2. Toast & Server IP Pill Copy
   -------------------------------------------------------------------------- */
let toastTimer = null;
function showOriginToast(title, subtitle) {
    ensureSharedOverlays();
    const toast = document.getElementById('or-toast');
    document.getElementById('or-toast-title').textContent = title;
    document.getElementById('or-toast-sub').textContent = subtitle;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('is-visible');
    }, 3600);
}

function copyServerAddress() {
    const placeholderIp = 'play.ypimc.net';
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(placeholderIp).catch(() => {});
    }
    const targetTs = new Date('2027-06-01T00:00:00+08:00').getTime();
    const daysLeft = Math.max(0, Math.floor((targetTs - Date.now()) / 86400000));
    showOriginToast(
        '已複製預告位址！距離開服還有 ' + daysLeft + ' 天',
        '《YPIMC LIVE》預計 2027 年 6 月開放（正式 IP 開服前夕公布）'
    );
}

/* --------------------------------------------------------------------------
   3. Theater Video Modal
   -------------------------------------------------------------------------- */
let activeModalVideoId = 'GZqicEcCrY0';

function openTheaterModal(videoId) {
    ensureSharedOverlays();
    const info = YPIMC_VIDEOS[videoId] || YPIMC_VIDEOS.GZqicEcCrY0;
    activeModalVideoId = info.id;

    document.getElementById('modal-video-date').textContent = info.meta;
    document.getElementById('modal-video-title').textContent = info.title;
    document.getElementById('modal-external-link').href = info.externalUrl;
    document.getElementById('modal-switch-btn').textContent = info.switchLabel;
    document.getElementById('theater-video-iframe').src =
        'https://www.youtube.com/embed/' + info.id + '?autoplay=1&rel=0';

    document.getElementById('theater-modal').classList.add('is-open');
}

function toggleModalVideo() {
    const current = YPIMC_VIDEOS[activeModalVideoId] || YPIMC_VIDEOS.GZqicEcCrY0;
    openTheaterModal(current.otherId);
}

function closeTheaterModal() {
    const modal = document.getElementById('theater-modal');
    if (!modal) return;
    document.getElementById('theater-video-iframe').src = '';
    modal.classList.remove('is-open');
}

/* --------------------------------------------------------------------------
   4. News Article Reader Modal
   -------------------------------------------------------------------------- */
function openNewsArticle(articleKey) {
    ensureSharedOverlays();
    const item = YPIMC_NEWS_ARTICLES[articleKey];
    if (!item) return;

    const tagEl = document.getElementById('article-modal-tag');
    tagEl.textContent = item.tag;
    tagEl.className = 'meta-tag ' + item.tagColor;

    document.getElementById('article-modal-date').textContent = item.date;
    const coverEl = document.getElementById('article-modal-cover');
    coverEl.src = item.cover;
    coverEl.alt = item.title;
    document.getElementById('article-modal-title').textContent = item.title;

    const bodyEl = document.getElementById('article-modal-body');
    bodyEl.innerHTML = item.paragraphs.map((p) => '<p>' + p + '</p>').join('');

    const ctaEl = document.getElementById('article-modal-cta');
    if (item.videoId) {
        ctaEl.innerHTML = `
            <button type="button" class="btn-amber" onclick="closeNewsArticle();openTheaterModal('${item.videoId}')">
                ▶ 立即觀看官方影片
            </button>
        `;
    } else {
        ctaEl.innerHTML = `
            <a href="guides.html" class="btn-blue">探索校園指南 →</a>
            <a href="gallery.html" class="btn-dark">查看實景截圖</a>
        `;
    }

    document.getElementById('article-modal').classList.add('is-open');
}

function closeNewsArticle() {
    const modal = document.getElementById('article-modal');
    if (modal) modal.classList.remove('is-open');
}

/* --------------------------------------------------------------------------
   5. Fullscreen Screenshot Lightbox
   -------------------------------------------------------------------------- */
let currentShotIndex = 0;

function openScreenshotLightbox(index) {
    ensureSharedOverlays();
    currentShotIndex = (index + YPIMC_SCREENSHOTS.length) % YPIMC_SCREENSHOTS.length;
    const shot = YPIMC_SCREENSHOTS[currentShotIndex];

    const imgEl = document.getElementById('lightbox-image');
    imgEl.src = shot.src;
    imgEl.alt = shot.title + ' — ' + shot.desc;

    document.getElementById('lightbox-counter').textContent =
        '0' + (currentShotIndex + 1) + ' / 0' + YPIMC_SCREENSHOTS.length;
    document.getElementById('lightbox-tag').textContent = shot.tag;
    document.getElementById('lightbox-title').textContent = shot.title;
    document.getElementById('lightbox-desc').textContent = shot.desc;

    document.querySelectorAll('#screenshot-lightbox .lb-dot').forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentShotIndex);
    });

    document.getElementById('screenshot-lightbox').classList.add('is-open');
}

function stepLightbox(delta) {
    openScreenshotLightbox(currentShotIndex + delta);
}

function closeScreenshotLightbox() {
    const lb = document.getElementById('screenshot-lightbox');
    if (lb) lb.classList.remove('is-open');
}

/* --------------------------------------------------------------------------
   6. Live Countdown Timer (Target: 2027-06-01T00:00:00+08:00)
   -------------------------------------------------------------------------- */
const LAUNCH_TIMESTAMP = new Date('2027-06-01T00:00:00+08:00').getTime();

function updateAllCountdowns() {
    const remaining = Math.max(0, LAUNCH_TIMESTAMP - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining / 3600000) % 24);
    const mins = Math.floor((remaining / 60000) % 60);
    const secs = Math.floor((remaining / 1000) % 60);

    document.querySelectorAll('[data-cd-pill]').forEach((el) => {
        el.textContent = days + '天';
    });

    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');

    if (dEl) dEl.textContent = String(days);
    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(mins).padStart(2, '0');
    if (sEl) sEl.textContent = String(secs).padStart(2, '0');
}

/* --------------------------------------------------------------------------
   7. Page-Specific Widgets (Hero Switcher, News Filter, Guides Reader, FAQ)
   -------------------------------------------------------------------------- */
function switchHeroScene(index) {
    const shot = YPIMC_SCREENSHOTS[index];
    const heroImg = document.getElementById('hero-main-img');
    if (!shot || !heroImg) return;

    heroImg.style.opacity = '0.45';
    setTimeout(() => {
        heroImg.src = shot.src;
        heroImg.alt = shot.title + ' — ' + shot.desc;
        heroImg.style.opacity = '1';
    }, 140);

    document.querySelectorAll('.scene-dot-btn').forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === index);
    });
}

function selectGuideTopic(topicKey, shouldScroll = false) {
    const data = YPIMC_GUIDES_DATA[topicKey];
    const panel = document.getElementById('guide-reader-panel');
    if (!data || !panel) return;

    document.querySelectorAll('.guide-tile').forEach((tile) => {
        const isMatch = tile.getAttribute('data-guide') === topicKey;
        tile.classList.toggle('is-selected', isMatch);
    });

    const badge = document.getElementById('guide-reader-badge');
    badge.className = 'guide-article-badge ' + data.colorClass;

    const activeTileSvg = document.querySelector(`.guide-tile[data-guide="${topicKey}"] svg`);
    if (activeTileSvg) {
        badge.innerHTML = activeTileSvg.outerHTML;
    }

    document.getElementById('guide-reader-eyebrow').textContent = data.eyebrow;
    document.getElementById('guide-reader-title').textContent = data.title;
    document.getElementById('guide-reader-paragraphs').innerHTML =
        data.paragraphs.map((p) => '<p>' + p + '</p>').join('');

    document.getElementById('guide-reader-specs').innerHTML = data.specs
        .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
        .join('');

    const shot = YPIMC_SCREENSHOTS[data.shotIndex] || YPIMC_SCREENSHOTS[0];
    const imgEl = document.getElementById('guide-reader-img');
    imgEl.src = shot.src;
    imgEl.alt = shot.title;
    document.getElementById('guide-reader-caption').textContent = data.caption;

    const figEl = document.getElementById('guide-reader-figure');
    figEl.onclick = () => openScreenshotLightbox(data.shotIndex);

    if (shouldScroll) {
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    ensureSharedOverlays();
    updateAllCountdowns();
    setInterval(updateAllCountdowns, 1000);

    // Mobile drawer toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', () => {
            const open = mobileDrawer.classList.toggle('is-open');
            mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.faq-card');
            const wasOpen = card.classList.contains('is-open');
            document.querySelectorAll('.faq-card').forEach((c) => {
                c.classList.remove('is-open');
                const b = c.querySelector('.faq-btn');
                if (b) b.setAttribute('aria-expanded', 'false');
            });
            if (!wasOpen) {
                card.classList.add('is-open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // News Filter Pills
    const filterPills = document.querySelectorAll('[data-news-filter]');
    if (filterPills.length > 0) {
        filterPills.forEach((pill) => {
            pill.addEventListener('click', () => {
                const cat = pill.getAttribute('data-news-filter');
                filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
                document.querySelectorAll('[data-news-cat]').forEach((card) => {
                    const match = cat === 'all' || card.getAttribute('data-news-cat') === cat;
                    card.style.display = match ? '' : 'none';
                });
            });
        });
    }

    // Guides Initialization & URL query support (?topic=buildings)
    if (document.getElementById('guide-reader-panel')) {
        const params = new URLSearchParams(window.location.search);
        const initialTopic = params.get('topic');
        if (initialTopic && YPIMC_GUIDES_DATA[initialTopic]) {
            selectGuideTopic(initialTopic, true);
        } else {
            selectGuideTopic('gate', false);
        }
    }

    // Global Keyboard Shortcuts for Modals
    window.addEventListener('keydown', (e) => {
        const theaterOpen = document.getElementById('theater-modal')?.classList.contains('is-open');
        const articleOpen = document.getElementById('article-modal')?.classList.contains('is-open');
        const lbOpen = document.getElementById('screenshot-lightbox')?.classList.contains('is-open');

        if (theaterOpen && e.key === 'Escape') closeTheaterModal();
        if (articleOpen && e.key === 'Escape') closeNewsArticle();
        if (lbOpen) {
            if (e.key === 'Escape') closeScreenshotLightbox();
            if (e.key === 'ArrowLeft') stepLightbox(-1);
            if (e.key === 'ArrowRight') stepLightbox(1);
        }
    });
});
