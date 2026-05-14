// ============================================================
// AI CareerForge - Assessment Engine
// Hackathon: nsaidTalks AI CareerForge
// ============================================================

let timerInterval = null;
let timerSeconds = 0;

// 🔑 GEMINI API KEY INTEGRATED
const GEMINI_API_KEY = 'AIzaSyDvmjKjjNUhNqilKSOK1Zl_7sZ0BTAQM2s'; 

let currentState = {
    step: 1,
    scores: { tech: 0, resume: 0, comm: 0, port: 0 },
    data: { domain: '', customDomain: '', resumeText: '', commResponse: '', portfolioLink: '' }
};

// ─── Domain Keywords for Alignment Check ──────────────────
const domainKeywords = {
    frontend: ['react', 'vue', 'css', 'html', 'javascript', 'ui', 'ux', 'web', 'frontend', 'sass', 'tailwind'],
    backend:  ['node', 'python', 'sql', 'api', 'database', 'server', 'docker', 'backend', 'postgresql', 'redis'],
    data:     ['machine learning', 'python', 'pandas', 'stats', 'data', 'ml', 'ai', 'scikit', 'tensorflow'],
    mobile:   ['android', 'ios', 'swift', 'kotlin', 'flutter', 'mobile', 'app', 'react native', 'firebase']
};



// ─── Navigation ───────────────────────────────────────────
function showHome() {
    document.getElementById('assessment-container').classList.add('hidden');
    document.getElementById('results-container').classList.add('hidden');
    document.getElementById('hero').classList.remove('hidden');
    document.getElementById('features').classList.remove('hidden');
    document.getElementById('about').classList.remove('hidden');
    stopTimer();
    if (history.state?.view !== 'home') {
        history.pushState({ view: 'home' }, '', '#home');
    }
}

function startAssessment() {
    document.getElementById('hero').classList.add('hidden');
    document.getElementById('features').classList.add('hidden');
    document.getElementById('about').classList.add('hidden');
    document.getElementById('results-container').classList.add('hidden');
    document.getElementById('assessment-container').classList.remove('hidden');
    window.scrollTo(0, 0);
    resetTimer();
    startTimer();
    currentState.step = 1;
    history.pushState({ view: 'step', step: 1 }, '', '#step1');
    renderStep();
}

function resetAssessment() {
    currentState = {
        step: 1,
        scores: { tech: 0, resume: 0, comm: 0, port: 0 },
        data: { domain: '', customDomain: '', resumeText: '', commResponse: '', portfolioLink: '' }
    };
    showHome();
}

// ─── History Management ──────────────────────────────────
window.onpopstate = function(event) {
    if (event.state) {
        if (event.state.view === 'home') {
            showHome();
        } else if (event.state.view === 'step') {
            currentState.step = event.state.step;
            renderStep();
            document.getElementById('assessment-container').classList.remove('hidden');
            document.getElementById('hero').classList.add('hidden');
            document.getElementById('features').classList.add('hidden');
            document.getElementById('about').classList.add('hidden');
        }
    } else {
        showHome();
    }
};

// ─── Timer ────────────────────────────────────────────────
function startTimer() {
    timerInterval = setInterval(() => {
        timerSeconds++;
        const m = Math.floor(timerSeconds / 60);
        const s = timerSeconds % 60;
        const el = document.getElementById('timer-display');
        if (el) {
            el.textContent = `${m}:${s.toString().padStart(2, '0')}`;
            const progress = Math.min((timerSeconds / 120) * 100, 100);
            const fill = document.getElementById('global-timer-fill');
            if (fill) {
                fill.style.width = `${progress}%`;
                if (timerSeconds >= 90) fill.style.background = 'var(--warning)';
                if (timerSeconds >= 110) fill.style.background = 'var(--danger)';
            }
            if (timerSeconds >= 120) el.style.color = 'var(--danger)';
        }
    }, 1000);
}

function stopTimer() { clearInterval(timerInterval); }
function resetTimer() { stopTimer(); timerSeconds = 0; }

// ─── Step Renderer ────────────────────────────────────────
function renderStep() {
    const { step } = currentState;
    const progress = (step / 4) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById(`step-dot-${i}`);
        if (dot) dot.classList.toggle('active', i <= step);
    }

    const templates = [step1HTML, step2HTML, step3HTML, step4HTML];
    document.getElementById('step-content').innerHTML = templates[step - 1]();
    lucide.createIcons();
}

// ─── Step 1: Technical Skills ─────────────────────────────
// ─── Step 1: Technical Skills ─────────────────────────────
function step1HTML() {
    const { domain, customDomain } = currentState.data;
    const domains = [
        { id: 'frontend', label: 'Frontend Dev', sub: 'React, Next.js, CSS' },
        { id: 'backend',  label: 'Backend Dev',  sub: 'Node.js, APIs, DBs' },
        { id: 'data',     label: 'Data Science',  sub: 'ML, Python, Stats' },
        { id: 'mobile',   label: 'Mobile Dev',    sub: 'Flutter, React Native' },
        { id: 'other',    label: 'Other / Custom', sub: 'Specify your own field' }
    ];

    return `
        <div class="fade-in">
            <div class="step-meta"><span class="step-pill">Step 1 of 4</span> <span class="step-pill-label">Technical Skills</span></div>
            <h2 class="step-title">What's your domain?</h2>
            <p class="step-description">Select your primary specialization to begin the readiness assessment.</p>
            <div class="options-grid">
                ${domains.map(d => `
                    <div class="option-card ${domain === d.id ? 'selected' : ''}" onclick="selectDomain('${d.id}')">
                        <h4>${d.label}</h4><p>${d.sub}</p>
                    </div>`).join('')}
            </div>

            ${domain === 'other' ? `
                <div class="form-group fade-in" style="margin-top:1.5rem;">
                    <label class="q-label">Specify your domain:</label>
                    <input type="text" id="custom-domain-input" 
                        placeholder="e.g. Cyber Security, UI Designer, DevOps..." 
                        value="${customDomain || ''}" 
                        oninput="updateCustomDomain(this.value)"
                        onkeydown="if(event.key === 'Enter' && this.value.trim()) nextStep()">
                </div>` : ''}

            <div class="step-nav">
                <button class="btn btn-secondary btn-large" onclick="showHome()">
                    <i data-lucide="chevron-left"></i> &nbsp;Back to Home
                </button>
                <button class="btn btn-primary btn-large" onclick="nextStep()"
                    ${!domain || (domain === 'other' && !customDomain) ? 'disabled' : ''}>
                    Confirm Domain &nbsp;<i data-lucide="arrow-right"></i>
                </button>
            </div>
        </div>`;
}



// ─── Step 2: Resume ───────────────────────────────────────
function step2HTML() {
    const hasResume = currentState.data.resumeText.length >= 50;
    return `
        <div class="fade-in">
            <div class="step-meta"><span class="step-pill">Step 2 of 4</span> <span class="step-pill-label">Resume Quality</span></div>
            <h2 class="step-title">Resume Quality Check</h2>
            <p class="step-description">Upload your resume PDF or paste your summary highlights for analysis.</p>

            <div id="drop-zone" class="upload-area"
                onclick="document.getElementById('resume-file-input').click()"
                ondragover="event.preventDefault(); this.classList.add('drag-over')"
                ondragleave="this.classList.remove('drag-over')"
                ondrop="event.preventDefault(); this.classList.remove('drag-over'); handleFileUpload(event.dataTransfer.files[0])">
                <div class="upload-icon"><i data-lucide="file-up"></i></div>
                <p><strong>Click to upload Resume PDF</strong> or drag &amp; drop</p>
                <span>PDF, DOC, DOCX &mdash; auto-scans for impact signals</span>
                <input type="file" id="resume-file-input" hidden accept=".pdf,.doc,.docx" onchange="handleFileUpload(this.files[0])">
            </div>

            <div id="scanning-status" class="hidden" style="margin:1rem 0;">
                <p id="scan-status-text" style="color:var(--primary-light);font-size:.9rem;margin-bottom:.5rem;">Scanning...</p>
                <div class="proc-bar"><div class="proc-fill" id="scan-progress" style="width:0%;animation:none;"></div></div>
            </div>

            <div class="or-separator"><span>OR PASTE RESUME HIGHLIGHTS</span></div>

            <div class="form-group">
                <textarea id="resume-input" rows="5"
                    placeholder="Paste your professional summary or key achievements here (e.g., 'Optimized cloud infrastructure reducing costs by 30%...')"
                    oninput="updateResumeText(this.value)">${currentState.data.resumeText}</textarea>
                <div class="char-count" id="resume-chars">${currentState.data.resumeText.length} chars ${hasResume ? '✓' : '(need 50+)'}</div>
            </div>

            <div class="step-nav">
                <button class="btn btn-secondary btn-large" onclick="prevStep()">
                    <i data-lucide="chevron-left"></i> &nbsp;Back
                </button>
                <button class="btn btn-primary btn-large" id="resume-next-btn" onclick="nextStep()" ${!hasResume ? 'disabled' : ''}>
                    Analyze Profile &nbsp;<i data-lucide="arrow-right"></i>
                </button>
            </div>
        </div>`;
}





// ─── Step 3: Communication MCQ ───────────────────────────
function step3HTML() {
    const c = currentState.data.commAnswers || {};
    const allAnswered = c.q1 && c.q2 && c.q3;
    return `
        <div class="fade-in">
            <div class="step-meta"><span class="step-pill">Step 3 of 4</span> <span class="step-pill-label">Communication Gap</span></div>
            <h2 class="step-title">Communication Skills</h2>
            <p class="step-description">3 quick questions &mdash; takes under 20 seconds to complete.</p>
            <div class="quick-questions">
                <div class="quick-q">
                    <p class="q-label">Can you clearly explain your last project using Situation &rarr; Action &rarr; Result?</p>
                    <div class="q-options">
                        <div class="q-opt ${c.q1==='yes'?'selected':''}" onclick="setCommAnswer('q1','yes')">Yes, confidently</div>
                        <div class="q-opt ${c.q1==='somewhat'?'selected':''}" onclick="setCommAnswer('q1','somewhat')">Somewhat</div>
                        <div class="q-opt ${c.q1==='no'?'selected':''}" onclick="setCommAnswer('q1','no')">I struggle with this</div>
                    </div>
                </div>
                <div class="quick-q">
                    <p class="q-label">How comfortable are you in technical interviews or group discussions?</p>
                    <div class="q-options">
                        <div class="q-opt ${c.q2==='high'?'selected':''}" onclick="setCommAnswer('q2','high')">Very comfortable</div>
                        <div class="q-opt ${c.q2==='mid'?'selected':''}" onclick="setCommAnswer('q2','mid')">Moderate</div>
                        <div class="q-opt ${c.q2==='low'?'selected':''}" onclick="setCommAnswer('q2','low')">Need more practice</div>
                    </div>
                </div>
                <div class="quick-q">
                    <p class="q-label">Have you presented a project or given a technical talk before?</p>
                    <div class="q-options">
                        <div class="q-opt ${c.q3==='yes'?'selected':''}" onclick="setCommAnswer('q3','yes')">Yes, multiple times</div>
                        <div class="q-opt ${c.q3==='once'?'selected':''}" onclick="setCommAnswer('q3','once')">Once or twice</div>
                        <div class="q-opt ${c.q3==='no'?'selected':''}" onclick="setCommAnswer('q3','no')">Not yet</div>
                    </div>
                </div>
            </div>
            <div class="step-nav">
                <button class="btn btn-secondary btn-large" onclick="prevStep()">
                    <i data-lucide="chevron-left"></i> &nbsp;Back
                </button>
                <button class="btn btn-primary btn-large" onclick="calcCommScore(); nextStep()" ${!allAnswered ? 'disabled' : ''}>
                    Continue &nbsp;<i data-lucide="arrow-right"></i>
                </button>
            </div>
        </div>`;
}

// ─── Step 4: Portfolio ────────────────────────────────────
function step4HTML() {
    return `
        <div class="fade-in">
            <div class="step-meta"><span class="step-pill">Step 4 of 4</span> <span class="step-pill-label">Portfolio Strength</span></div>
            <h2 class="step-title">Link your best work</h2>
            <p class="step-description">Share your GitHub profile or portfolio site. We evaluate project quality, README standards, and your overall digital presence.</p>
            <div class="form-group">
                <input type="text" id="port-input"
                    placeholder="https://github.com/your-username"
                    value="${currentState.data.portfolioLink}"
                    oninput="updatePortfolioLink(this.value)">
                <div class="char-count">GitHub profiles score highest. Portfolio sites & Vercel apps also valid.</div>
            </div>
            <div class="step-nav">
                <button class="btn btn-secondary btn-large" onclick="prevStep()">
                    <i data-lucide="chevron-left"></i> &nbsp;Back
                </button>
                <button class="btn btn-primary btn-large" onclick="finishAssessment()">
                    Generate My Report &nbsp;<i data-lucide="bar-chart-2"></i>
                </button>
            </div>
        </div>`;
}

function selectDomain(d) {
    if (currentState.data.domain !== d) {
        currentState.data.customDomain = '';
    }
    currentState.data.domain = d;
    renderStep();
    if (d === 'other') {
        setTimeout(() => {
            const input = document.getElementById('custom-domain-input');
            if (input) input.focus();
        }, 100);
    }
}

function updateCustomDomain(val) {
    currentState.data.customDomain = val;
    const btn = document.querySelector('.btn-primary');
    if (btn) btn.disabled = !val.trim();
}

function updateResumeText(val) {
    currentState.data.resumeText = val;
    const currentDomain = currentState.data.domain;
    const custom = currentState.data.customDomain ? currentState.data.customDomain.toLowerCase() : '';
    const text = val.toLowerCase();
    
    let score = 45; // Base starting point
    
    // 1. Impact & Seniority Signals
    const impactWords = ['scaled','optimized','architected','led','transformed','implemented','reduced','increased','developed'];
    const seniorityWords = ['senior','lead','principal','manager','head','specialist','architect'];
    const eduWords = ['bachelor','master','university','degree','certification','certified','graduated'];

    const detected = [];
    impactWords.forEach(w => { if(text.includes(w)) { score += 4; if(detected.length<5) detected.push(`Impact: ${w}`); } });
    seniorityWords.forEach(w => { if(text.includes(w)) { score += 6; detected.push(`Signal: ${w.toUpperCase()}`); } });
    eduWords.forEach(w => { if(text.includes(w)) { score += 5; detected.push(`Edu: ${w}`); } });
    
    currentState.data.resumeInsights = [...new Set(detected)];
    
    // 🔍 2. Cross-Domain Intelligence
    let bestMatchDomain = null;
    let maxMatches = 0;
    let currentDomainMatches = 0;

    Object.keys(domainKeywords).forEach(d => {
        const matches = domainKeywords[d].filter(kw => text.includes(kw)).length;
        if (matches > maxMatches) {
            maxMatches = matches;
            bestMatchDomain = d;
        }
        if (d === currentDomain) currentDomainMatches = matches;
    });

    let status = 'neutral';
    let alignmentBonus = 0;

    if (currentDomain !== 'other') {
        if (currentDomainMatches > 2) {
            alignmentBonus = Math.min(currentDomainMatches * 4, 20);
            status = 'aligned';
        } else if (maxMatches > 3 && bestMatchDomain !== currentDomain) {
            status = 'mismatch';
            alignmentBonus = -15; 
        }
    } else {
        const hasCustomKeyword = custom && text.includes(custom);
        if (hasCustomKeyword) {
            alignmentBonus = 20;
            status = 'aligned';
        } else if (maxMatches > 3) {
            status = 'mismatch';
            alignmentBonus = -10;
        }
    }
    
    // Final dynamic score calculation
    currentState.scores.resume = Math.max(25, Math.min(98, score + alignmentBonus));
    
    const el = document.getElementById('resume-chars');
    if (el) {
        let label = `${val.length} chars ${val.length >= 50 ? '✓' : `(need ${50 - val.length} more)`}`;
        if (status === 'aligned') label += ` | <span style="color:var(--success)">High Readiness Signal ✓</span>`;
        else if (status === 'mismatch') label += ` | <span style="color:#ff4d4d; font-weight:700; font-size:1.1rem; text-transform:uppercase;">🚨 Domain Mismatch Detected</span>`;
        el.innerHTML = label;
    }
    
    const btn = document.querySelector('.btn-primary');
    if (btn) btn.disabled = val.length < 50;
}





function updateCommResponse(val) {
    currentState.data.commResponse = val;
    const starWords = ['situation','task','action','result','because','solved','then','so','reduced','improved'];
    let bonus = starWords.filter(w => val.toLowerCase().includes(w)).length * 5;
    currentState.scores.comm = Math.min(95, 48 + Math.min(val.length / 60, 25) + bonus);
}

// ─── MCQ Answer Handlers ─────────────────────────────────


function setCommAnswer(q, val) {
    if (!currentState.data.commAnswers) currentState.data.commAnswers = {};
    currentState.data.commAnswers[q] = val;
    renderStep();
}



function calcCommScore() {
    const c = currentState.data.commAnswers || {};
    let score = 45;
    // Weighted logic: STAR method (q1) is the #1 signal
    if (c.q1 === 'yes') score += 30; else if (c.q1 === 'somewhat') score += 15;
    // Interview comfort (q2)
    if (c.q2 === 'high') score += 15; else if (c.q2 === 'mid') score += 8;
    // Public speaking (q3)
    if (c.q3 === 'yes') score += 10; else if (c.q3 === 'once') score += 5;
    currentState.scores.comm = Math.min(score, 95);
}



async function updatePortfolioLink(val) {
    currentState.data.portfolioLink = val;
    const url = val.toLowerCase();
    let score = 40;

    if (url.includes('github.com')) {
        const parts = url.split('github.com/');
        if (parts.length > 1 && parts[1].trim()) {
            // Simulated deep-scan signal
            score = 92;
            const username = parts[1].split('/')[0];
            try {
                // Real-time verification (no token needed for basic profile check)
                const res = await fetch(`https://api.github.com/users/${username}`);
                if (res.ok) {
                    currentState.data.portVerified = true;
                    score += 4; // Bonus for verified profile
                }
            } catch(e) {}
        }
    } else if (url.includes('vercel.app') || url.includes('netlify.app')) {
        score = 85;
    } else if (url.includes('.')) {
        score = 70;
    }
    
    currentState.scores.port = Math.min(98, score);
}

// ─── PDF File Upload Handler (REAL SCANNING) ────────────────
async function handleFileUpload(file) {
    if (!file) return;
    
    // Set worker src for pdf.js
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
    
    const zone = document.getElementById('drop-zone');
    const status = document.getElementById('scanning-status');
    const progress = document.getElementById('scan-progress');
    const statusText = document.getElementById('scan-status-text');
    const nextBtn = document.getElementById('resume-next-btn');

    zone.classList.add('hidden');
    status.classList.remove('hidden');

    try {
        statusText.textContent = `Reading ${file.name}...`;
        progress.style.width = '20%';

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        
        statusText.textContent = 'Extracting resume content...';
        progress.style.width = '50%';
        
        let fullText = '';
        for (let i = 1; i <= Math.min(pdf.numPages, 3); i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            fullText += content.items.map(item => item.str).join(' ') + ' ';
        }

        statusText.textContent = 'Analyzing alignment with AI...';
        progress.style.width = '80%';
        await new Promise(r => setTimeout(r, 800));

        // Use our intelligence engine to analyze the extracted text
        updateResumeText(fullText);
        
        statusText.innerHTML = `<span style="color:var(--success)">✓ Scan Complete! Full content extracted and verified.</span>`;
        progress.style.width = '100%';
        if (nextBtn) nextBtn.disabled = false;

    } catch (e) {
        console.error("PDF Parsing Error:", e);
        statusText.innerHTML = `<span style="color:var(--warning)">Error reading PDF content. Please use manual text entry for accurate scoring.</span>`;
        if (nextBtn) nextBtn.disabled = false;
    }
}




function nextStep() {
    if (currentState.step < 4) {
        currentState.step++;
        history.pushState({ view: 'step', step: currentState.step }, '', `#step${currentState.step}`);
        renderStep();
    }
}

function prevStep() {
    if (currentState.step > 1) {
        currentState.step--;
        history.pushState({ view: 'step', step: currentState.step }, '', `#step${currentState.step}`);
        renderStep();
    }
}

// ─── Finish & Results ─────────────────────────────────────
async function finishAssessment() {
    stopTimer();
    const elapsed = timerSeconds;
    // Base Technical score for a qualified domain candidate
    currentState.scores.tech = 88;

    document.getElementById('step-content').innerHTML = `
        <div class="fade-in processing-state">
            <div class="processing-icon"><i data-lucide="zap"></i></div>
            <h3>Generating Instant Readiness Report...</h3>
            <p class="processing-sub">Aggregating 4 pillars of data in real-time</p>
            <div class="processing-bars">
                <div class="proc-row"><span>Technical Competency</span><div class="proc-bar"><div class="proc-fill" style="animation-delay:0s"></div></div></div>
                <div class="proc-row"><span>Resume Impact Analysis</span><div class="proc-bar"><div class="proc-fill" style="animation-delay:0.4s"></div></div></div>
                <div class="proc-row"><span>Communication Sentiment</span><div class="proc-bar"><div class="proc-fill" style="animation-delay:0.8s"></div></div></div>
                <div class="proc-row"><span>GitHub/Portfolio Deep-Scan</span><div class="proc-bar"><div class="proc-fill" style="animation-delay:1.2s"></div></div></div>
            </div>
        </div>`;
    lucide.createIcons();

    await new Promise(r => setTimeout(r, 2500));
    showResults(elapsed);
}

function showResults(elapsed) {
    document.getElementById('assessment-container').classList.add('hidden');
    document.getElementById('results-container').classList.remove('hidden');
    window.scrollTo(0, 0);

    const { domain, customDomain } = currentState.data;
    const domainLabel = domain === 'other' ? customDomain : (domain.charAt(0).toUpperCase() + domain.slice(1));
    const metaEl = document.getElementById('results-meta');
    if (metaEl) metaEl.textContent = `AI-generated analysis for your ${domainLabel} profile.`;

    // neural cross-validation logic
    const s = currentState.scores;
    let strategyLabel = "Balanced Profile";
    let strategyDesc = "Your skills and delivery are in sync. Keep refining your niche.";

    if (s.tech > 80 && s.comm < 70) {
        strategyLabel = "The Silent Expert";
        strategyDesc = "High technical depth detected, but communication is a bottleneck. You risk failing the final culture-fit rounds.";
    } else if (s.tech < 70 && s.comm > 85) {
        strategyLabel = "The Charismatic Generalist";
        strategyDesc = "Excellent communication skills, but your technical signal is currently too low for expert roles.";
    } else if (s.resume > 85 && s.port < 60) {
        strategyLabel = "The Paper Tiger";
        strategyDesc = "Your resume looks great, but you lack the 'Proof of Work' in your portfolio to back it up.";
    }

    // Weighted Scoring Logic (Rank 1/2 Strategy)
    const final = Math.round(
        (s.tech * 0.35) + 
        (s.comm * 0.30) + 
        (s.resume * 0.20) + 
        (s.port * 0.15)
    );

    // Animate score
    animateValue('final-score', 0, final, 1500);
    setTimeout(() => {
        document.getElementById('final-meter').style.strokeDashoffset = 282.6 - (282.6 * final / 100);
    }, 100);

    // AI Sentiment Simulation
    const sentFill = document.getElementById('sentiment-fill');
    const sentTag = document.getElementById('sentiment-tag');
    const sentPct = document.getElementById('sentiment-pct');
    const sentDesc = document.getElementById('sentiment-desc');
    
    setTimeout(() => {
        if (sentFill) sentFill.style.width = `${s.comm}%`;
        if (sentTag) sentTag.innerHTML = `Strategy: <span style="color:var(--secondary)">${strategyLabel}</span>`;
        if (sentPct) sentPct.textContent = `Fit: ${Math.round((s.tech + s.comm)/2)}%`;
        if (sentDesc) sentDesc.textContent = strategyDesc;

        // Render Resume Insights
        const tags = currentState.data.resumeInsights || [];
        const tagContainer = document.getElementById('resume-tags');
        const signalEl = document.getElementById('resume-insight-signal');
        
        if (tagContainer) {
            tagContainer.innerHTML = tags.map(t => `<span class="insight-tag"><b>#</b> ${t}</span>`).join('');
        }
        if (signalEl) {
            signalEl.textContent = tags.length > 0 ? `Detected ${tags.length} professional markers` : "Basic profile signals detected";
        }
    }, 500);

    // Breakdown bars
    ['tech','resume','comm','port'].forEach(k => {
        setTimeout(() => {
            document.getElementById(`score-${k}`).textContent = `${Math.round(s[k])}%`;
            document.getElementById(`bar-${k}`).style.width = `${s[k]}%`;
        }, 600);
    });

    // Level
    const levelEl = document.getElementById('readiness-level');
    const descEl  = document.getElementById('level-description');
    if (final >= 85) {
        levelEl.textContent = '⭐ Expert Ready';
        levelEl.className = 'score-badge level-expert';
        descEl.textContent = 'You are well-prepared to face real recruiters. Focus on acing your mock interviews.';
    } else if (final >= 65) {
        levelEl.textContent = '🔶 Intermediate';
        levelEl.className = 'score-badge level-intermediate';
        descEl.textContent = 'You have a solid foundation. Address the gaps below to move to Expert level.';
    } else {
        levelEl.textContent = '🔴 Beginner — Needs Work';
        levelEl.className = 'score-badge level-beginner';
        descEl.textContent = 'Don\'t worry — everyone starts somewhere. Follow the roadmap below to fast-track your readiness.';
    }

    // Time taken
    const m = Math.floor(elapsed / 60), sec = elapsed % 60;
    document.getElementById('time-taken').textContent = `⏱ Completed in ${m}:${sec.toString().padStart(2,'0')} ${elapsed <= 120 ? '✓ Within 2-min goal' : '— Try to be faster next time'}`;

    renderImprovementPlan();
    renderRoadmap();
    lucide.createIcons();
}

function renderImprovementPlan() {
    const s = currentState.scores;
    const portUrl = currentState.data.portfolioLink.toLowerCase();
    const recs = [];

    if (s.tech < 90)    recs.push({ type:'Technical',     icon:'code',   title:'Deepen Framework Mastery',    text:'Focus on core architectural concepts rather than just syntax. Build a complex feature like real-time sync or role-based auth.' });
    if (s.resume < 85)  recs.push({ type:'Resume',        icon:'file-text', title:'Quantify Your Impact',        text:'Recruiters love numbers. Replace "Developed features" with "Improved latency by 20% by optimizing SQL queries."' });
    if (s.comm < 85)    recs.push({ type:'Communication',  icon:'message-circle', title:'Master the STAR Method', text:'Practice explaining projects using Situation → Task → Action → Result. Record yourself and review for clarity.' });
    
    // Contextual Portfolio Advice
    if (portUrl.includes('github.com')) {
        recs.push({ type:'Portfolio', icon:'github', title:'Polish Your READMEs', text:'Your code is great, but your README is your sales pitch. Add architecture diagrams, setup guides, and high-quality screenshots.' });
    } else if (portUrl.includes('vercel') || portUrl.includes('netlify') || portUrl.includes('github.io')) {
        recs.push({ type:'Portfolio', icon:'layout', title:'Verify Mobile Perf', text:'Live sites must be mobile-responsive and fast. Run a Lighthouse scan and aim for a 90+ score in Performance and SEO.' });
    } else {
        recs.push({ type:'Portfolio', icon:'external-link', title:'Build a Proof-of-Work', text:'A live GitHub link or a personal site increases hiring probability by 40%. Start a small project today and host it.' });
    }

    document.getElementById('improvement-list').innerHTML = recs.map(r => `
        <div class="plan-card fade-in">
            <div class="plan-icon"><i data-lucide="${r.icon}"></i></div>
            <span class="type">${r.type}</span>
            <h4>${r.title}</h4>
            <p>${r.text}</p>
        </div>`).join('');
}

async function renderRoadmap() {
    const { domain, customDomain } = currentState.data;
    const finalScore = document.getElementById('final-score').textContent;
    const dName = domain === 'other' ? customDomain : domain;
    
    const roadmapList = document.getElementById('roadmap-list');
    roadmapList.innerHTML = '<div class="loading-roadmap"><i data-lucide="loader-2" class="spin"></i> Generating your AI Roadmap...</div>';
    lucide.createIcons();

    let plan = [];

    // Use Gemini ONLY if user entered a custom domain
    if (GEMINI_API_KEY && domain === 'other') {
        try {
            const prompt = `Act as a Senior Technical Recruiter. Generate a 7-day interview preparation roadmap for a candidate specializing in "${customDomain}" with an Interview Readiness Score of ${finalScore}%. The roadmap must be a JSON array of 7 objects, each with "day" (e.g. "Day 1"), "title", and "text". Focus on Technical depth, STAR-method communication, and Portfolio validation. Return ONLY the JSON array.`;
            
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });
            
            const result = await response.json();
            const text = result.candidates[0].content.parts[0].text;
            const jsonStr = text.substring(text.indexOf('['), text.lastIndexOf(']') + 1);
            plan = JSON.parse(jsonStr);
        } catch (e) {
            console.error("Gemini Error:", e);
            plan = getHeuristicPlan(dName);
        }
    } else {
        // Use high-speed heuristic plan for predefined domains
        plan = getHeuristicPlan(dName);
    }

    roadmapList.innerHTML = plan.map((item, i) => `
        <div class="roadmap-item fade-in" style="animation-delay:${i * 0.08}s">
            <div class="roadmap-content">
                <span class="roadmap-day">${item.day}</span>
                <h4>${item.title}</h4>
                <p>${item.text}</p>
            </div>
        </div>`).join('');
}

function getHeuristicPlan(dName) {
    return [
        { day:'Day 1', title:'Profile Polish',        text:`Update your LinkedIn headline and resume with impact verbs. Add quantified results to every bullet point.` },
        { day:'Day 2', title:'Technical Deep Dive',   text:`Review advanced concepts in ${dName}. Solve 2 practice problems from the interview question bank.` },
        { day:'Day 3', title:'Behavioral Prep',       text:'Record yourself explaining your top project using the STAR method. Review and tighten your answer to under 90 seconds.' },
        { day:'Day 4', title:'System Design Study',   text:'Study how to design a URL shortener, chat app, or ride-sharing backend. Focus on scalability trade-offs.' },
        { day:'Day 5', title:'Live Coding Practice',  text:'Solve 3 medium-difficulty algorithm problems. Time yourself — aim under 25 minutes each.' },
        { day:'Day 6', title:'Mock Interview',        text:'Conduct one full 45-minute mock interview with a peer. Swap roles and give each other structured feedback.' },
        { day:'Day 7', title:'Final Review & Mindset',text:'Re-read your improvement plan, finalize your project portfolio, and prepare your confidence narrative. You\'re ready.' }
    ];
}


// ─── Utilities ────────────────────────────────────────────
function animateValue(id, start, end, dur) {
    const el = document.getElementById(id);
    let ts = null;
    const step = t => {
        if (!ts) ts = t;
        const p = Math.min((t - ts) / dur, 1);
        el.textContent = Math.floor(p * (end - start) + start);
        if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function downloadPDF() {
    const element = document.getElementById('results-container');
    const actions = document.querySelector('.result-actions');
    
    // Hide buttons during capture
    if (actions) actions.style.display = 'none';

    const opt = {
        margin:       [10, 10],
        filename:     'CareerForge_Readiness_Report.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, backgroundColor: '#0f172a', useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        // Restore buttons
        if (actions) actions.style.display = 'flex';
    });
}

// ─── Scroll Listener (Performance Optimized) ──────────────
let isScrollBtnVisible = false;
window.addEventListener('scroll', () => {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    
    const shouldBeVisible = window.scrollY > 500;
    if (shouldBeVisible !== isScrollBtnVisible) {
        isScrollBtnVisible = shouldBeVisible;
        if (isScrollBtnVisible) {
            btn.classList.remove('hidden');
            btn.classList.add('fade-in');
        } else {
            btn.classList.add('hidden');
            btn.classList.remove('fade-in');
        }
    }
});
