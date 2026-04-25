const fs = require('fs');
const c = fs.readFileSync('index.html', 'utf8');
const lines = c.split('\n');

// Helper: find line index containing a string, starting from 'from'
function findLine(str, from = 0) {
  for (let i = from; i < lines.length; i++) {
    if (lines[i].includes(str)) return i;
  }
  return -1;
}

// ── 1. COURSES SECTION ──────────────────────────────────────
const coursesStart = findLine('<section class="section" id="courses">');
const coursesEnd   = findLine('<!-- ═══════ SOLUTIONS SECTION', coursesStart);
console.log('Courses:', coursesStart + 1, '~', coursesEnd);

const infoPfx = './images/Professional_hand-drawn_infographic_illustration_s-';
const infoSfx = [
  '1774566043058.png','1774566061661.png','1774566068479.png',
  '1774566075168.png','1774566080674.png','1774566086242.png',
];

const newCourses = `    <section class="section" id="courses">
        <div class="section-label">Early Bird Courses</div>
        <h2 class="section-title">Agent 팩토리 오픈<br>슈퍼 얼리버드 특가</h2>
        <p class="section-desc">실무에 즉시 적용 가능한 AI 자동화 커리큘럼을 특별 가격으로 만나보세요.</p>

        <div class="eb-grid">

            <div class="eb-card">
                <div class="eb-image" style="background-image: url('./images/1.png');">
                    <span class="eb-badge badge-challenge">Challenge</span>
                </div>
                <div class="eb-body">
                    <h4 class="eb-name">챌린지 Course</h4>
                    <p class="eb-desc">Openclaw 1인 무인 기업 구축 챌린지 — 로컬 AI 세팅부터 첫 수익 파이프라인 완성까지</p>
                    <div class="eb-price-area">
                        <div class="eb-original">정가 1,990,000원</div>
                        <div class="eb-price">1,490,000원 <span class="eb-disc">25% OFF</span></div>
                    </div>
                    <div class="eb-schedule">📅 2026년 4–6월 · 매월 말일</div>
                    <button class="eb-btn" onclick="buyCourse('challenge')">구매하기</button>
                </div>
            </div>

            <div class="eb-card eb-featured">
                <div class="eb-image" style="background-image: url('./images/2.png');">
                    <span class="eb-badge badge-hackathon">Hackathon</span>
                </div>
                <div class="eb-body">
                    <h4 class="eb-name">해커톤 특강</h4>
                    <p class="eb-desc">Openclaw + 커스텀 Skills 해커톤 — 1인 자동화 비즈니스 시스템 48시간 만에 구축하기</p>
                    <div class="eb-price-area">
                        <div class="eb-original">정가 660,000원</div>
                        <div class="eb-price">330,000원 <span class="eb-disc">50% OFF</span></div>
                    </div>
                    <div class="eb-schedule">📅 2026년 상시 · 매주 일요일 15:00–21:00</div>
                    <button class="eb-btn" onclick="buyCourse('hackathon')">구매하기</button>
                </div>
            </div>

            <div class="eb-card eb-featured eb-agency">
                <div class="eb-image" style="background-image: url('./images/3.png');">
                    <span class="eb-badge badge-agency">Agency</span>
                </div>
                <div class="eb-body">
                    <h4 class="eb-name">Agent 에이전시 2기</h4>
                    <p class="eb-desc">엔터프라이즈급 AI 직원 솔루션 도입 — 기업 맞춤형 Agent 제작 전문 에이전시 창업</p>
                    <div class="eb-price-area">
                        <div class="eb-original">정가 2,990,000원</div>
                        <div class="eb-price">1,490,000원 <span class="eb-disc">50% OFF</span></div>
                    </div>
                    <div class="eb-schedule">📅 26.4.10 시작 · 일정 추후 공지</div>
                    <button class="eb-btn" onclick="buyCourse('agency')">구매하기</button>
                </div>
            </div>

            <div class="eb-card">
                <div class="eb-image" style="background-image: url('./images/4.png');">
                    <span class="eb-badge badge-partner">Partner</span>
                </div>
                <div class="eb-body">
                    <h4 class="eb-name">협력사 패키지</h4>
                    <p class="eb-desc">에이전트 도입 맞춤형 솔루션 — 사내 지식 기반 Openclaw 로컬 구축 및 직원 AI 온보딩 지원</p>
                    <div class="eb-price-area">
                        <div class="eb-price">12,000,000원</div>
                        <div class="eb-note">협력사별 개별 MOU 체결</div>
                    </div>
                    <div class="eb-schedule">📅 2026년 상반기 · 맞춤형 일정 협의</div>
                    <button class="eb-btn" onclick="buyCourse('partnership')">문의하기</button>
                </div>
            </div>

        </div>
    </section>

`;

// ── 2. FEATURES SECTION ──────────────────────────────────────
const featStart = findLine('<section class="section" id="features">');
const featEnd   = findLine('<!-- ═══════ CTA SECTION', featStart);
console.log('Features:', featStart + 1, '~', featEnd);

const newFeatures = `    <section class="section" id="features">
        <div class="section-label">Why Phoenix AI</div>
        <h2 class="section-title"><em>피닉스AI vs 일반 교육의</em><br>차별점</h2>
        <p class="section-desc">11년 노하우로 완성한 실무 중심 비즈니스 자동화 솔루션</p>

        <div class="diff-grid">

            <div class="diff-card">
                <div class="diff-image" style="background-image: url('${infoPfx}${infoSfx[0]}');"></div>
                <div class="diff-body">
                    <div class="diff-icon">🎯</div>
                    <h4 class="diff-title">실무 프로젝트 완성</h4>
                    <p class="diff-desc">단순 강의가 아닌 실제 비즈니스 자동화 프로젝트를 직접 구현하여 즉시 활용 가능</p>
                </div>
            </div>

            <div class="diff-card">
                <div class="diff-image" style="background-image: url('${infoPfx}${infoSfx[1]}');"></div>
                <div class="diff-body">
                    <div class="diff-icon">👨‍🏫</div>
                    <h4 class="diff-title">1:1 맞춤 멘토링</h4>
                    <p class="diff-desc">주 1회 개인별 맞춤 멘토링으로 내 비즈니스에 최적화된 자동화 솔루션 설계</p>
                </div>
            </div>

            <div class="diff-card">
                <div class="diff-image" style="background-image: url('${infoPfx}${infoSfx[2]}');"></div>
                <div class="diff-body">
                    <div class="diff-icon">🏢</div>
                    <h4 class="diff-title">기업 실전 사례</h4>
                    <p class="diff-desc">실제 기업에서 운영 중인 자동화 시스템을 기반으로 한 실전 커리큘럼</p>
                </div>
            </div>

            <div class="diff-card">
                <div class="diff-image" style="background-image: url('${infoPfx}${infoSfx[3]}');"></div>
                <div class="diff-body">
                    <div class="diff-icon">🤝</div>
                    <h4 class="diff-title">커뮤니티 네트워킹</h4>
                    <p class="diff-desc">AI 자동화 전문가 커뮤니티에서 지속적인 성장과 네트워킹 기회 제공</p>
                </div>
            </div>

            <div class="diff-card">
                <div class="diff-image" style="background-image: url('${infoPfx}${infoSfx[4]}');"></div>
                <div class="diff-body">
                    <div class="diff-icon">📦</div>
                    <h4 class="diff-title">즉시 활용 템플릿</h4>
                    <p class="diff-desc">바로 사용 가능한 자동화 템플릿과 워크플로우 제공으로 빠른 도입 가능</p>
                </div>
            </div>

            <div class="diff-card">
                <div class="diff-image" style="background-image: url('${infoPfx}${infoSfx[5]}');"></div>
                <div class="diff-body">
                    <div class="diff-icon">🔄</div>
                    <h4 class="diff-title">평생 업데이트</h4>
                    <p class="diff-desc">빠르게 변화하는 AI 기술에 맞춰 커리큘럼과 자료를 지속적으로 업데이트</p>
                </div>
            </div>

        </div>
    </section>

`;

// ── APPLY ──────────────────────────────────────────────────
// Replace from bottom to top so line numbers stay valid
// First features, then courses (features comes after courses)
const beforeCourses = lines.slice(0, coursesStart).join('\n');
const betweenC2F    = lines.slice(coursesEnd, featStart).join('\n');
const afterFeatures = lines.slice(featEnd).join('\n');

const result = beforeCourses + '\n' + newCourses + betweenC2F + '\n' + newFeatures + afterFeatures;
fs.writeFileSync('index.html', result, 'utf8');
console.log('Done. Total lines:', result.split('\n').length);
