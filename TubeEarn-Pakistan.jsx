import { useState, useEffect, useRef } from "react";

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const MOCK_VIDEOS = [
  { id: "v1", url: "https://youtube.com/watch?v=dQw4w9WgXcQ", title: "Pakistani Street Food Tour Lahore", category: "vlog", rewards: { watch: 4, like: 2, comment: 6, subscribe: 8 }, thumbnail: "🍜", completions: 234 },
  { id: "v2", url: "https://youtube.com/watch?v=abc123", title: "Top 10 Gaming Moments Pakistan 2024", category: "gaming", rewards: { watch: 5, like: 3, comment: 7, subscribe: 10 }, thumbnail: "🎮", completions: 187 },
  { id: "v3", url: "https://youtube.com/watch?v=xyz789", title: "Pakistani Drama Review – Tere Bin", category: "drama", rewards: { watch: 3, like: 2, comment: 5, subscribe: 7 }, thumbnail: "🎭", completions: 312 },
  { id: "v4", url: "https://youtube.com/watch?v=mno456", title: "Tech Unboxing Samsung S24 Pakistan", category: "tech", rewards: { watch: 4, like: 2, comment: 6, subscribe: 9 }, thumbnail: "📱", completions: 156 },
  { id: "v5", url: "https://youtube.com/watch?v=pqr789", title: "Cooking Biryani Recipe – Easy Steps", category: "cooking", rewards: { watch: 3, like: 2, comment: 5, subscribe: 7 }, thumbnail: "🍛", completions: 421 },
];

const LIVE_FEED = [
  { name: "Ali", city: "Multan", action: "earned 120 PKR", time: "2m ago", type: "earn" },
  { name: "Sara", city: "Karachi", action: "requested withdrawal", time: "5m ago", type: "withdraw" },
  { name: "Hamza", city: "Lahore", action: "earned 85 PKR", time: "8m ago", type: "earn" },
  { name: "Fatima", city: "Islamabad", action: "completed 5 tasks", time: "11m ago", type: "task" },
  { name: "Usman", city: "Peshawar", action: "earned 200 PKR", time: "14m ago", type: "earn" },
  { name: "Zara", city: "Quetta", action: "joined via referral", time: "17m ago", type: "refer" },
  { name: "Bilal", city: "Rawalpindi", action: "earned 65 PKR", time: "20m ago", type: "earn" },
  { name: "Ayesha", city: "Faisalabad", action: "requested withdrawal", time: "23m ago", type: "withdraw" },
];

const TEAM_MEMBERS = [
  { name: "Ahmad Raza", level: 1, earned: 450, tasks: 23, joined: "2 days ago" },
  { name: "Nida Khan", level: 1, earned: 320, tasks: 18, joined: "3 days ago" },
  { name: "Imran Ali", level: 2, earned: 150, tasks: 9, joined: "5 days ago" },
  { name: "Sobia Malik", level: 1, earned: 280, tasks: 15, joined: "1 day ago" },
  { name: "Kamran Sheikh", level: 2, earned: 90, tasks: 5, joined: "1 week ago" },
];

const TRANSACTIONS = [
  { type: "earn", desc: "Watch task – Gaming video", amount: 5, date: "Today, 2:34 PM" },
  { type: "earn", desc: "Comment task – Vlog video", amount: 7, date: "Today, 1:12 PM" },
  { type: "earn", desc: "Referral bonus – Ahmad Raza", amount: 100, date: "Yesterday" },
  { type: "earn", desc: "Like task – Drama review", amount: 2, date: "Yesterday" },
  { type: "earn", desc: "Subscribe task – Tech channel", amount: 9, date: "2 days ago" },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;500&family=Nunito:wght@400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #080c14;
    --bg2: #0d1320;
    --bg3: #111827;
    --card: #0f1724;
    --card2: #141e2e;
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.12);
    --red: #ff2d55;
    --red2: #ff6680;
    --gold: #f5a623;
    --gold2: #ffd166;
    --green: #06d6a0;
    --blue: #3a86ff;
    --purple: #7c3aed;
    --text: #f0f4ff;
    --text2: #8899bb;
    --text3: #4a5568;
    --glow: 0 0 20px rgba(255,45,85,0.3);
    --glow2: 0 0 40px rgba(255,45,85,0.15);
  }

  body { background: var(--bg); color: var(--text); font-family: 'Nunito', sans-serif; overflow-x: hidden; }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--red); border-radius: 2px; }

  /* AUTH SCREEN */
  .auth-wrap {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,45,85,0.18) 0%, transparent 60%),
                radial-gradient(ellipse 60% 40% at 80% 100%, rgba(58,134,255,0.1) 0%, transparent 50%),
                var(--bg);
    padding: 20px;
  }

  .auth-card {
    width: 100%;
    max-width: 440px;
    background: var(--card);
    border: 1px solid var(--border2);
    border-radius: 24px;
    padding: 40px;
    box-shadow: 0 40px 80px rgba(0,0,0,0.6), var(--glow2);
    position: relative;
    overflow: hidden;
  }

  .auth-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--red), var(--gold), transparent);
  }

  .logo-wrap {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 32px;
    justify-content: center;
  }

  .logo-icon {
    width: 48px;
    height: 48px;
    background: linear-gradient(135deg, var(--red), #c0392b);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: var(--glow);
  }

  .logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
  }

  .logo-text span { color: var(--red); }

  .auth-tabs {
    display: flex;
    background: var(--bg2);
    border-radius: 12px;
    padding: 4px;
    margin-bottom: 28px;
  }

  .auth-tab {
    flex: 1;
    padding: 10px;
    border-radius: 9px;
    border: none;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    font-weight: 700;
    font-size: 14px;
    transition: all 0.2s;
    background: transparent;
    color: var(--text2);
  }

  .auth-tab.active {
    background: var(--red);
    color: white;
    box-shadow: var(--glow);
  }

  .form-group { margin-bottom: 18px; }

  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: var(--text2);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 8px;
    font-family: 'IBM Plex Mono', monospace;
  }

  .form-input {
    width: 100%;
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 10px;
    padding: 13px 16px;
    color: var(--text);
    font-family: 'Nunito', sans-serif;
    font-size: 15px;
    transition: all 0.2s;
    outline: none;
  }

  .form-input:focus {
    border-color: var(--red);
    box-shadow: 0 0 0 3px rgba(255,45,85,0.15);
  }

  .form-input::placeholder { color: var(--text3); }

  .btn-primary {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, var(--red), #c0392b);
    border: none;
    border-radius: 12px;
    color: white;
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.5px;
    box-shadow: var(--glow);
    margin-top: 8px;
  }

  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 0 30px rgba(255,45,85,0.5); }
  .btn-primary:active { transform: translateY(0); }

  .otp-hint {
    text-align: center;
    font-size: 12px;
    color: var(--text3);
    margin-top: 16px;
    font-family: 'IBM Plex Mono', monospace;
  }

  /* LAYOUT */
  .app-layout {
    display: flex;
    min-height: 100vh;
  }

  /* SIDEBAR */
  .sidebar {
    width: 240px;
    background: var(--bg2);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 24px 0;
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    z-index: 100;
    transition: transform 0.3s;
  }

  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 20px 24px;
    border-bottom: 1px solid var(--border);
  }

  .sidebar-logo-icon {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, var(--red), #c0392b);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    box-shadow: var(--glow);
  }

  .sidebar-logo-text {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 800;
  }

  .sidebar-logo-text span { color: var(--red); }

  .nav-section {
    padding: 16px 12px 8px;
    font-size: 10px;
    font-weight: 700;
    color: var(--text3);
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-family: 'IBM Plex Mono', monospace;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 20px;
    cursor: pointer;
    color: var(--text2);
    font-size: 14px;
    font-weight: 600;
    transition: all 0.15s;
    margin: 2px 8px;
    border-radius: 10px;
    position: relative;
  }

  .nav-item:hover { background: var(--card); color: var(--text); }

  .nav-item.active {
    background: rgba(255,45,85,0.12);
    color: var(--red2);
  }

  .nav-item.active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 60%;
    background: var(--red);
    border-radius: 0 3px 3px 0;
  }

  .nav-icon { font-size: 18px; width: 22px; text-align: center; }

  .sidebar-balance {
    margin: auto 12px 0;
    background: linear-gradient(135deg, rgba(255,45,85,0.15), rgba(245,166,35,0.1));
    border: 1px solid rgba(255,45,85,0.2);
    border-radius: 14px;
    padding: 16px;
  }

  .balance-label {
    font-size: 11px;
    color: var(--text2);
    font-family: 'IBM Plex Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 4px;
  }

  .balance-amount {
    font-family: 'Syne', sans-serif;
    font-size: 22px;
    font-weight: 800;
    color: var(--gold2);
  }

  .balance-pkr { font-size: 12px; color: var(--text2); margin-left: 2px; }

  /* MAIN */
  .main-content {
    margin-left: 240px;
    flex: 1;
    padding: 28px;
    background: radial-gradient(ellipse 80% 40% at 50% -5%, rgba(255,45,85,0.06) 0%, transparent 50%), var(--bg);
    min-height: 100vh;
  }

  /* TOPBAR */
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;
  }

  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 24px;
    font-weight: 800;
  }

  .topbar-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .user-badge {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--card);
    border: 1px solid var(--border2);
    border-radius: 40px;
    padding: 6px 16px 6px 6px;
    cursor: pointer;
  }

  .user-avatar {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, var(--red), var(--purple));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 800;
    color: white;
  }

  .user-name { font-size: 13px; font-weight: 700; }

  /* STAT CARDS */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 20px;
    position: relative;
    overflow: hidden;
    transition: all 0.2s;
  }

  .stat-card:hover { border-color: var(--border2); transform: translateY(-2px); }

  .stat-card::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 80px; height: 80px;
    background: radial-gradient(circle, var(--accent-color, rgba(255,45,85,0.2)) 0%, transparent 70%);
    border-radius: 50%;
    transform: translate(20px, -20px);
  }

  .stat-icon {
    font-size: 24px;
    margin-bottom: 12px;
  }

  .stat-value {
    font-family: 'Syne', sans-serif;
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 4px;
  }

  .stat-label { font-size: 12px; color: var(--text2); font-weight: 600; }

  .stat-change {
    font-size: 11px;
    color: var(--green);
    font-family: 'IBM Plex Mono', monospace;
    margin-top: 4px;
  }

  /* SECTION CARDS */
  .section-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 24px;
    margin-bottom: 20px;
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
  }

  .badge {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    font-family: 'IBM Plex Mono', monospace;
  }

  .badge-red { background: rgba(255,45,85,0.15); color: var(--red2); border: 1px solid rgba(255,45,85,0.25); }
  .badge-green { background: rgba(6,214,160,0.12); color: var(--green); border: 1px solid rgba(6,214,160,0.25); }
  .badge-gold { background: rgba(245,166,35,0.12); color: var(--gold2); border: 1px solid rgba(245,166,35,0.25); }
  .badge-blue { background: rgba(58,134,255,0.12); color: #7eb3ff; border: 1px solid rgba(58,134,255,0.25); }

  /* TASK CARDS */
  .task-card {
    background: var(--card2);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 18px;
    margin-bottom: 12px;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .task-card:hover { border-color: rgba(255,45,85,0.3); background: var(--bg3); }

  .task-card.completed {
    opacity: 0.5;
    pointer-events: none;
  }

  .task-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 14px;
    gap: 12px;
  }

  .task-thumb {
    width: 44px;
    height: 44px;
    background: var(--bg2);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
  }

  .task-info { flex: 1; }

  .task-title {
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 4px;
    line-height: 1.3;
  }

  .task-cat {
    font-size: 11px;
    color: var(--text2);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-family: 'IBM Plex Mono', monospace;
  }

  .task-rewards {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-bottom: 14px;
  }

  .reward-chip {
    display: flex;
    align-items: center;
    gap: 4px;
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 20px;
    padding: 4px 10px;
    font-size: 12px;
    font-weight: 700;
    font-family: 'IBM Plex Mono', monospace;
    color: var(--gold2);
    cursor: pointer;
    transition: all 0.15s;
  }

  .reward-chip:hover {
    background: rgba(245,166,35,0.12);
    border-color: rgba(245,166,35,0.4);
  }

  .reward-chip.done {
    color: var(--green);
    background: rgba(6,214,160,0.08);
    border-color: rgba(6,214,160,0.25);
  }

  .reward-chip span { font-size: 13px; }

  /* PROGRESS BAR */
  .progress-bar-wrap {
    background: var(--bg2);
    border-radius: 20px;
    height: 6px;
    overflow: hidden;
    margin-bottom: 8px;
  }

  .progress-bar-fill {
    height: 100%;
    border-radius: 20px;
    background: linear-gradient(90deg, var(--red), var(--gold));
    transition: width 0.5s ease;
  }

  .progress-label {
    font-size: 11px;
    color: var(--text2);
    font-family: 'IBM Plex Mono', monospace;
  }

  /* WATCH MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
    backdrop-filter: blur(4px);
  }

  .modal-card {
    background: var(--card);
    border: 1px solid var(--border2);
    border-radius: 20px;
    padding: 28px;
    width: 100%;
    max-width: 480px;
    box-shadow: 0 40px 80px rgba(0,0,0,0.8);
    position: relative;
  }

  .modal-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--red), transparent);
    border-radius: 20px 20px 0 0;
  }

  .modal-title {
    font-family: 'Syne', sans-serif;
    font-size: 18px;
    font-weight: 800;
    margin-bottom: 20px;
  }

  .watch-progress {
    background: var(--bg2);
    border-radius: 14px;
    padding: 20px;
    margin-bottom: 20px;
    text-align: center;
  }

  .timer-display {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 36px;
    font-weight: 500;
    color: var(--red2);
    margin-bottom: 8px;
    letter-spacing: 2px;
  }

  .timer-hint { font-size: 12px; color: var(--text2); }

  .comment-box {
    width: 100%;
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 10px;
    padding: 12px;
    color: var(--text);
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
    resize: vertical;
    min-height: 80px;
    outline: none;
    transition: border-color 0.2s;
    margin-bottom: 16px;
  }

  .comment-box:focus { border-color: var(--red); }
  .comment-box::placeholder { color: var(--text3); }

  .modal-actions {
    display: flex;
    gap: 10px;
  }

  .btn-secondary {
    flex: 1;
    padding: 12px;
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 10px;
    color: var(--text2);
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-secondary:hover { border-color: var(--border2); color: var(--text); }

  .btn-earn {
    flex: 2;
    padding: 12px;
    background: linear-gradient(135deg, var(--green), #059669);
    border: none;
    border-radius: 10px;
    color: white;
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 0 20px rgba(6,214,160,0.3);
  }

  .btn-earn:hover { transform: translateY(-1px); box-shadow: 0 0 30px rgba(6,214,160,0.5); }
  .btn-earn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  /* LIVE FEED */
  .live-feed {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 320px;
    overflow-y: auto;
  }

  .feed-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: var(--card2);
    border-radius: 10px;
    border: 1px solid var(--border);
    animation: slideIn 0.3s ease;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-10px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .feed-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .feed-dot.earn { background: var(--green); box-shadow: 0 0 6px var(--green); }
  .feed-dot.withdraw { background: var(--gold); box-shadow: 0 0 6px var(--gold); }
  .feed-dot.task { background: var(--blue); box-shadow: 0 0 6px var(--blue); }
  .feed-dot.refer { background: var(--purple); box-shadow: 0 0 6px var(--purple); }

  .feed-text { font-size: 13px; flex: 1; }
  .feed-name { font-weight: 700; }
  .feed-city { color: var(--text2); }
  .feed-time { font-size: 11px; color: var(--text3); font-family: 'IBM Plex Mono', monospace; }

  /* REFERRAL */
  .ref-code-box {
    display: flex;
    align-items: center;
    gap: 12px;
    background: var(--bg2);
    border: 1px dashed rgba(255,45,85,0.4);
    border-radius: 12px;
    padding: 16px 20px;
    margin-bottom: 20px;
  }

  .ref-code {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 22px;
    font-weight: 500;
    letter-spacing: 4px;
    color: var(--gold2);
    flex: 1;
  }

  .btn-copy {
    padding: 8px 16px;
    background: rgba(255,45,85,0.15);
    border: 1px solid rgba(255,45,85,0.3);
    border-radius: 8px;
    color: var(--red2);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.15s;
    font-family: 'IBM Plex Mono', monospace;
  }

  .btn-copy:hover { background: rgba(255,45,85,0.25); }

  .team-table { width: 100%; border-collapse: collapse; }
  .team-table th {
    text-align: left;
    padding: 8px 12px;
    font-size: 11px;
    color: var(--text3);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: 'IBM Plex Mono', monospace;
    border-bottom: 1px solid var(--border);
  }
  .team-table td {
    padding: 12px;
    font-size: 13px;
    border-bottom: 1px solid var(--border);
  }
  .team-table tr:last-child td { border-bottom: none; }

  .level-badge {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    font-family: 'IBM Plex Mono', monospace;
  }

  .level-1 { background: rgba(58,134,255,0.15); color: #7eb3ff; }
  .level-2 { background: rgba(124,58,237,0.15); color: #a78bfa; }

  /* WITHDRAW */
  .withdraw-card {
    background: linear-gradient(135deg, rgba(245,166,35,0.08), rgba(255,45,85,0.05));
    border: 1px solid rgba(245,166,35,0.2);
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .withdraw-info .label { font-size: 12px; color: var(--text2); margin-bottom: 4px; font-family: 'IBM Plex Mono', monospace; }
  .withdraw-info .amount { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; color: var(--gold2); }
  .withdraw-info .sub { font-size: 12px; color: var(--text3); margin-top: 4px; }

  .withdraw-progress { flex: 1; margin-left: 32px; }
  .withdraw-pct { font-size: 13px; color: var(--text2); margin-bottom: 8px; text-align: right; font-family: 'IBM Plex Mono', monospace; }

  .method-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px; }

  .method-card {
    background: var(--card2);
    border: 2px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
  }

  .method-card.selected {
    border-color: var(--red);
    background: rgba(255,45,85,0.08);
  }

  .method-icon { font-size: 28px; margin-bottom: 8px; }
  .method-name { font-size: 12px; font-weight: 700; }

  /* ADMIN */
  .admin-tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    background: var(--card);
    padding: 6px;
    border-radius: 12px;
    border: 1px solid var(--border);
  }

  .admin-tab {
    flex: 1;
    padding: 10px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    font-size: 13px;
    font-weight: 700;
    transition: all 0.2s;
    background: transparent;
    color: var(--text2);
  }

  .admin-tab.active { background: var(--bg3); color: var(--text); }

  .data-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px;
    border-bottom: 1px solid var(--border);
  }

  .data-row:last-child { border-bottom: none; }

  .btn-sm {
    padding: 6px 14px;
    border-radius: 8px;
    border: none;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    transition: all 0.15s;
  }

  .btn-approve { background: rgba(6,214,160,0.15); color: var(--green); border: 1px solid rgba(6,214,160,0.3); }
  .btn-approve:hover { background: rgba(6,214,160,0.25); }
  .btn-reject { background: rgba(255,45,85,0.12); color: var(--red2); border: 1px solid rgba(255,45,85,0.25); }
  .btn-reject:hover { background: rgba(255,45,85,0.2); }

  /* TOAST */
  .toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: var(--card);
    border: 1px solid var(--border2);
    border-radius: 14px;
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.5);
    z-index: 9999;
    animation: toastIn 0.3s ease;
    max-width: 320px;
  }

  @keyframes toastIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .toast-icon { font-size: 24px; }
  .toast-msg { font-size: 14px; font-weight: 600; }
  .toast-amount { font-family: 'IBM Plex Mono', monospace; font-size: 16px; color: var(--green); font-weight: 600; }

  /* MOBILE RESPONSIVE */
  @media (max-width: 768px) {
    .sidebar { transform: translateX(-100%); }
    .sidebar.open { transform: translateX(0); }
    .main-content { margin-left: 0; padding: 16px; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .method-grid { grid-template-columns: repeat(3, 1fr); }
    .mobile-menu-btn { display: flex !important; }
    .withdraw-card { flex-direction: column; gap: 16px; }
    .withdraw-progress { margin-left: 0; width: 100%; }
  }

  .mobile-menu-btn {
    display: none;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: var(--card);
    border: 1px solid var(--border2);
    border-radius: 8px;
    cursor: pointer;
    font-size: 18px;
  }

  .overlay-bg {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    z-index: 99;
    display: none;
  }

  .overlay-bg.visible { display: block; }

  /* NOTIFICATION DOT */
  .notif-dot {
    width: 8px;
    height: 8px;
    background: var(--red);
    border-radius: 50%;
    position: absolute;
    top: 8px;
    right: 10px;
    box-shadow: 0 0 6px var(--red);
  }

  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  @media (max-width: 900px) { .two-col { grid-template-columns: 1fr; } }

  select.form-input option { background: var(--bg2); }
`;

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function TubeEarnApp() {
  const [authed, setAuthed] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [balance, setBalance] = useState(1340);
  const [tasksToday, setTasksToday] = useState(4);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null); // { video, action }
  const [watchTimer, setWatchTimer] = useState(0);
  const [watchActive, setWatchActive] = useState(false);
  const [comment, setComment] = useState("");
  const [completedActions, setCompletedActions] = useState({});
  const [liveFeedItems, setLiveFeedItems] = useState(LIVE_FEED.slice(0, 4));
  const [adminTab, setAdminTab] = useState("videos");
  const [withdrawMethod, setWithdrawMethod] = useState("jazzcash");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  const feedRef = useRef(0);

  // Auth form
  const [authForm, setAuthForm] = useState({ phone: "", email: "", password: "", otp: "" });
  const [authStep, setAuthStep] = useState(1);

  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.textContent = styles;
    document.head.appendChild(styleTag);
    return () => document.head.removeChild(styleTag);
  }, []);

  // Live feed rotation
  useEffect(() => {
    const interval = setInterval(() => {
      feedRef.current = (feedRef.current + 1) % LIVE_FEED.length;
      const newItem = LIVE_FEED[feedRef.current];
      setLiveFeedItems(prev => [newItem, ...prev.slice(0, 6)]);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Watch timer
  useEffect(() => {
    if (watchActive) {
      timerRef.current = setInterval(() => {
        setWatchTimer(t => {
          if (t >= 30) { setWatchActive(false); clearInterval(timerRef.current); return 30; }
          return t + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [watchActive]);

  const showToast = (icon, msg, amount) => {
    setToast({ icon, msg, amount });
    setTimeout(() => setToast(null), 3000);
  };

  const handleEarn = (amount, label) => {
    if (tasksToday >= 15) { showToast("⚠️", "Daily limit reached!", null); return; }
    setBalance(b => b + amount);
    setTasksToday(t => t + 1);
    showToast("🎉", label, `+${amount} PKR`);
  };

  const openModal = (video, action) => {
    setModal({ video, action });
    setWatchTimer(0);
    setWatchActive(false);
    setComment("");
    if (action === "watch") { setTimeout(() => setWatchActive(true), 500); }
  };

  const completeAction = () => {
    if (!modal) return;
    const key = `${modal.video.id}-${modal.action}`;
    if (completedActions[key]) return;
    let reward = 0;
    let label = "";
    switch (modal.action) {
      case "watch": reward = modal.video.rewards.watch; label = `Watch reward: ${modal.video.title.slice(0, 20)}...`; break;
      case "like": reward = modal.video.rewards.like; label = "Like reward earned!"; break;
      case "comment": reward = modal.video.rewards.comment; label = "Comment reviewed & approved!"; break;
      case "subscribe": reward = modal.video.rewards.subscribe; label = "Subscribe reward earned!"; break;
    }
    setCompletedActions(c => ({ ...c, [key]: true }));
    handleEarn(reward, label);
    setModal(null);
  };

  const handleAuth = () => {
    if (authStep === 1) { setAuthStep(2); return; }
    setAuthed(true);
  };

  // ─── AUTH ──────────────────────────────────────────────────────────────────
  if (!authed) return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="logo-wrap">
          <div className="logo-icon">▶</div>
          <div className="logo-text">Tube<span>Earn</span></div>
        </div>
        <p style={{ textAlign: "center", color: "var(--text2)", fontSize: 13, marginBottom: 28, fontFamily: "'IBM Plex Mono'" }}>
          Pakistan's #1 YouTube Earning Platform
        </p>
        <div className="auth-tabs">
          <button className={`auth-tab ${authTab === "login" ? "active" : ""}`} onClick={() => { setAuthTab("login"); setAuthStep(1); }}>Login</button>
          <button className={`auth-tab ${authTab === "signup" ? "active" : ""}`} onClick={() => { setAuthTab("signup"); setAuthStep(1); }}>Sign Up</button>
        </div>

        {authStep === 1 ? <>
          <div className="form-group">
            <label className="form-label">Pakistani Mobile Number</label>
            <input className="form-input" placeholder="03XX-XXXXXXX" value={authForm.phone} onChange={e => setAuthForm(f => ({ ...f, phone: e.target.value }))} />
          </div>
          {authTab === "signup" && <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" placeholder="you@example.com" type="email" value={authForm.email} onChange={e => setAuthForm(f => ({ ...f, email: e.target.value }))} />
          </div>}
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" placeholder="••••••••" type="password" value={authForm.password} onChange={e => setAuthForm(f => ({ ...f, password: e.target.value }))} />
          </div>
          <button className="btn-primary" onClick={handleAuth}>
            {authTab === "login" ? "Send OTP & Login" : "Send OTP & Register"}
          </button>
        </> : <>
          <div style={{ textAlign: "center", marginBottom: 24, padding: "16px", background: "var(--bg2)", borderRadius: 12 }}>
            <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 8 }}>OTP sent to {authForm.phone}</div>
            <div style={{ fontFamily: "'IBM Plex Mono'", fontSize: 24, color: "var(--gold2)", letterSpacing: 8 }}>● ● ● ●</div>
          </div>
          <div className="form-group">
            <label className="form-label">Enter OTP Code</label>
            <input className="form-input" placeholder="_ _ _ _" maxLength={4} style={{ textAlign: "center", letterSpacing: 8, fontSize: 22 }} value={authForm.otp} onChange={e => setAuthForm(f => ({ ...f, otp: e.target.value }))} />
          </div>
          <button className="btn-primary" onClick={handleAuth}>✓ Verify & Continue</button>
          <p className="otp-hint">Test OTP: 1234 &nbsp;|&nbsp; Expires in 5:00</p>
        </>}
      </div>
    </div>
  );

  // ─── DASHBOARD ─────────────────────────────────────────────────────────────
  const renderDashboard = () => (
    <>
      <div className="stats-grid">
        {[
          { icon: "💰", value: `${balance.toLocaleString()}`, label: "Total Balance (PKR)", change: "+340 today", color: "rgba(245,166,35,0.3)" },
          { icon: "✅", value: tasksToday, label: "Tasks Today", change: `${15 - tasksToday} remaining`, color: "rgba(6,214,160,0.3)" },
          { icon: "👥", value: "5", label: "Team Members", change: "+2 this week", color: "rgba(58,134,255,0.3)" },
          { icon: "🔥", value: "12", label: "Day Streak", change: "Personal best!", color: "rgba(255,45,85,0.3)" },
        ].map((s, i) => (
          <div className="stat-card" key={i} style={{ "--accent-color": s.color }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change">{s.change}</div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div className="section-card">
          <div className="section-header">
            <div className="section-title">📊 Daily Progress</div>
            <span className="badge badge-green">{tasksToday}/15 Tasks</span>
          </div>
          <div className="progress-bar-wrap" style={{ height: 12, marginBottom: 16 }}>
            <div className="progress-bar-fill" style={{ width: `${(tasksToday / 15) * 100}%` }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--text2)" }}>
            <span>Earned today: <b style={{ color: "var(--gold2)" }}>340 PKR</b></span>
            <span>Max today: <b>750 PKR</b></span>
          </div>

          <div style={{ marginTop: 20, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: "var(--text2)" }}>Recent Transactions</div>
            {TRANSACTIONS.slice(0, 4).map((t, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
                <span style={{ color: "var(--text2)" }}>{t.desc}</span>
                <span style={{ color: "var(--green)", fontFamily: "'IBM Plex Mono'", fontWeight: 700 }}>+{t.amount} PKR</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="section-header">
            <div className="section-title">🔴 Live Activity</div>
            <span className="badge badge-red">● LIVE</span>
          </div>
          <div className="live-feed">
            {liveFeedItems.map((item, i) => (
              <div className="feed-item" key={i}>
                <div className={`feed-dot ${item.type}`} />
                <div className="feed-text">
                  <span className="feed-name">{item.name}</span>
                  <span className="feed-city"> from {item.city}</span>
                  <span style={{ color: "var(--text2)" }}> {item.action}</span>
                </div>
                <div className="feed-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-header">
          <div className="section-title">🎯 Quick Start – Featured Tasks</div>
          <span className="badge badge-gold">Earn up to 750 PKR/day</span>
        </div>
        {MOCK_VIDEOS.slice(0, 3).map(v => <TaskCard key={v.id} video={v} />)}
        <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => setPage("tasks")}>
          View All Tasks →
        </button>
      </div>
    </>
  );

  // ─── TASK CARD ─────────────────────────────────────────────────────────────
  const TaskCard = ({ video }) => {
    const actions = ["watch", "like", "comment", "subscribe"];
    const doneCount = actions.filter(a => completedActions[`${video.id}-${a}`]).length;
    return (
      <div className="task-card">
        <div className="task-top">
          <div className="task-thumb">{video.thumbnail}</div>
          <div className="task-info">
            <div className="task-title">{video.title}</div>
            <div className="task-cat">#{video.category} · {video.completions} completions</div>
          </div>
        </div>
        <div className="task-rewards">
          {[
            { action: "watch", label: "▶ Watch", reward: video.rewards.watch },
            { action: "like", label: "👍 Like", reward: video.rewards.like },
            { action: "comment", label: "💬 Comment", reward: video.rewards.comment },
            { action: "subscribe", label: "🔔 Subscribe", reward: video.rewards.subscribe },
          ].map(({ action, label, reward }) => {
            const done = completedActions[`${video.id}-${action}`];
            return (
              <div
                key={action}
                className={`reward-chip ${done ? "done" : ""}`}
                onClick={() => !done && openModal(video, action)}
              >
                <span>{label}</span>
                <b>+{reward} PKR</b>
                {done && " ✓"}
              </div>
            );
          })}
        </div>
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${(doneCount / 4) * 100}%` }} />
        </div>
        <div className="progress-label">{doneCount}/4 actions completed · {[video.rewards.watch, video.rewards.like, video.rewards.comment, video.rewards.subscribe].reduce((a, b) => a + b, 0)} PKR total</div>
      </div>
    );
  };

  // ─── TASKS PAGE ─────────────────────────────────────────────────────────────
  const renderTasks = () => (
    <>
      <div className="section-card" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {["all", "gaming", "vlog", "drama", "tech", "cooking"].map(cat => (
            <span key={cat} className={`badge ${cat === "all" ? "badge-red" : "badge-gold"}`} style={{ cursor: "pointer", padding: "6px 14px" }}>
              {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </span>
          ))}
        </div>
      </div>
      <div className="section-card">
        <div className="section-header">
          <div className="section-title">🎬 Available Tasks</div>
          <span className="badge badge-green">{15 - tasksToday} slots left today</span>
        </div>
        {tasksToday >= 15 && (
          <div style={{ background: "rgba(255,45,85,0.1)", border: "1px solid rgba(255,45,85,0.3)", borderRadius: 12, padding: 16, marginBottom: 16, textAlign: "center", color: "var(--red2)" }}>
            ⚠️ Daily limit reached. Come back tomorrow for more tasks!
          </div>
        )}
        {MOCK_VIDEOS.map(v => <TaskCard key={v.id} video={v} />)}
      </div>
    </>
  );

  // ─── REFERRAL PAGE ──────────────────────────────────────────────────────────
  const renderTeam = () => (
    <>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {[
          { icon: "👥", value: "5", label: "Total Referrals" },
          { icon: "💰", value: "500", label: "Referral Earnings (PKR)" },
          { icon: "📈", value: "5%/2%", label: "Commission Rate" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-card">
        <div className="section-header">
          <div className="section-title">🔗 Your Referral Code</div>
          <span className="badge badge-gold">100 PKR bonus / referral</span>
        </div>
        <div className="ref-code-box">
          <div className="ref-code">TUBE-8X42</div>
          <button className="btn-copy" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
            {copied ? "✓ Copied!" : "Copy"}
          </button>
        </div>
        <div style={{ background: "var(--bg2)", borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: "var(--text2)", fontFamily: "'IBM Plex Mono'", marginBottom: 8 }}>REFERRAL LINK</div>
          <div style={{ fontSize: 13, color: "var(--text3)", wordBreak: "break-all" }}>
            https://tubeearn.pk/join?ref=TUBE-8X42
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ background: "rgba(58,134,255,0.08)", border: "1px solid rgba(58,134,255,0.2)", borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, color: "var(--text2)", fontFamily: "'IBM Plex Mono'", marginBottom: 4 }}>LEVEL 1 COMMISSION</div>
            <div style={{ fontSize: 22, fontFamily: "'Syne'", fontWeight: 800, color: "#7eb3ff" }}>5%</div>
            <div style={{ fontSize: 12, color: "var(--text3)" }}>of every earning by your direct referrals</div>
          </div>
          <div style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.2)", borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, color: "var(--text2)", fontFamily: "'IBM Plex Mono'", marginBottom: 4 }}>LEVEL 2 COMMISSION</div>
            <div style={{ fontSize: 22, fontFamily: "'Syne'", fontWeight: 800, color: "#a78bfa" }}>2%</div>
            <div style={{ fontSize: 12, color: "var(--text3)" }}>of earnings by your referrals' referrals</div>
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-header">
          <div className="section-title">👥 My Team</div>
          <span className="badge badge-blue">{TEAM_MEMBERS.length} members</span>
        </div>
        <table className="team-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Level</th>
              <th>Tasks</th>
              <th>Their Earnings</th>
              <th>Your Cut</th>
            </tr>
          </thead>
          <tbody>
            {TEAM_MEMBERS.map((m, i) => (
              <tr key={i}>
                <td><b>{m.name}</b><br /><span style={{ fontSize: 11, color: "var(--text3)" }}>Joined {m.joined}</span></td>
                <td><span className={`level-badge level-${m.level}`}>L{m.level}</span></td>
                <td style={{ fontFamily: "'IBM Plex Mono'", color: "var(--text2)" }}>{m.tasks}</td>
                <td style={{ fontFamily: "'IBM Plex Mono'", color: "var(--gold2)" }}>{m.earned} PKR</td>
                <td style={{ fontFamily: "'IBM Plex Mono'", color: "var(--green)" }}>
                  +{Math.round(m.earned * (m.level === 1 ? 0.05 : 0.02))} PKR
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );

  // ─── WITHDRAW PAGE ──────────────────────────────────────────────────────────
  const renderWithdraw = () => {
    const minWithdraw = 49999;
    const pct = Math.min((balance / minWithdraw) * 100, 100);
    return (
      <>
        <div className="withdraw-card">
          <div className="withdraw-info">
            <div className="label">AVAILABLE BALANCE</div>
            <div className="amount">{balance.toLocaleString()} <span style={{ fontSize: 16, color: "var(--text2)" }}>PKR</span></div>
            <div className="sub">Minimum withdrawal: 49,999 PKR</div>
          </div>
          <div className="withdraw-progress">
            <div className="withdraw-pct">{pct.toFixed(1)}% of minimum</div>
            <div className="progress-bar-wrap" style={{ height: 10 }}>
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 6, textAlign: "right" }}>
              Need {Math.max(0, minWithdraw - balance).toLocaleString()} PKR more
            </div>
          </div>
        </div>

        {balance < minWithdraw && (
          <div style={{ background: "rgba(255,45,85,0.08)", border: "1px solid rgba(255,45,85,0.2)", borderRadius: 12, padding: 16, marginBottom: 20, fontSize: 14, color: "var(--red2)" }}>
            ⚠️ You need at least 49,999 PKR to withdraw. Keep completing tasks to reach your goal!
          </div>
        )}

        <div className="section-card">
          <div className="section-title" style={{ marginBottom: 16 }}>💳 Withdrawal Method</div>
          <div className="method-grid">
            {[
              { id: "jazzcash", icon: "📱", name: "JazzCash" },
              { id: "easypaisa", icon: "💚", name: "Easypaisa" },
              { id: "bank", icon: "🏦", name: "Bank Transfer" },
            ].map(m => (
              <div key={m.id} className={`method-card ${withdrawMethod === m.id ? "selected" : ""}`} onClick={() => setWithdrawMethod(m.id)}>
                <div className="method-icon">{m.icon}</div>
                <div className="method-name">{m.name}</div>
              </div>
            ))}
          </div>

          <div className="form-group">
            <label className="form-label">Account Number / IBAN</label>
            <input className="form-input" placeholder={withdrawMethod === "bank" ? "PK36 SCBL 0000001123456702" : "03XX-XXXXXXX"} />
          </div>
          <div className="form-group">
            <label className="form-label">Account Holder Name</label>
            <input className="form-input" placeholder="Muhammad Ali" />
          </div>
          <div className="form-group">
            <label className="form-label">Amount (PKR)</label>
            <input className="form-input" placeholder="49,999" type="number" />
          </div>

          <button
            className="btn-primary"
            disabled={balance < minWithdraw}
            onClick={() => balance >= minWithdraw && showToast("✅", "Withdrawal request submitted!", "Processing in 1-3 days")}
          >
            {balance < minWithdraw ? `Need ${(minWithdraw - balance).toLocaleString()} PKR more` : "Request Withdrawal →"}
          </button>
        </div>

        <div className="section-card">
          <div className="section-title" style={{ marginBottom: 16 }}>📋 Withdrawal History</div>
          {[
            { date: "Mar 15, 2025", amount: "49,999", status: "Approved", method: "JazzCash" },
            { date: "Feb 28, 2025", amount: "52,000", status: "Approved", method: "Easypaisa" },
          ].map((w, i) => (
            <div key={i} className="data-row">
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{w.amount} PKR</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>{w.date} · {w.method}</div>
              </div>
              <span className="badge badge-green">✓ {w.status}</span>
            </div>
          ))}
        </div>
      </>
    );
  };

  // ─── ADMIN PANEL ────────────────────────────────────────────────────────────
  const renderAdmin = () => (
    <>
      <div style={{ background: "rgba(255,45,85,0.08)", border: "1px solid rgba(255,45,85,0.25)", borderRadius: 12, padding: 14, marginBottom: 20, fontSize: 13, color: "var(--red2)" }}>
        🔐 Admin Panel · Restricted Access
      </div>

      <div className="stats-grid">
        {[
          { icon: "👤", value: "2,847", label: "Total Users" },
          { icon: "📋", value: "12,340", label: "Tasks Completed" },
          { icon: "💰", value: "3.4M", label: "PKR Distributed" },
          { icon: "⏳", value: "8", label: "Pending Withdrawals" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-tabs">
        {["videos", "users", "withdrawals", "analytics"].map(t => (
          <button key={t} className={`admin-tab ${adminTab === t ? "active" : ""}`} onClick={() => setAdminTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {adminTab === "videos" && (
        <div className="section-card">
          <div className="section-header">
            <div className="section-title">🎬 Manage Videos</div>
            <button className="btn-sm btn-approve" onClick={() => showToast("➕", "Add video form opened", null)}>+ Add Video</button>
          </div>
          {MOCK_VIDEOS.map(v => (
            <div key={v.id} className="data-row">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 24 }}>{v.thumbnail}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{v.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)" }}>{v.category} · {v.completions} completions</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="btn-sm btn-approve">Edit</button>
                <button className="btn-sm btn-reject">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {adminTab === "users" && (
        <div className="section-card">
          <div className="section-title" style={{ marginBottom: 16 }}>👥 User Management</div>
          {["Ali Hassan – Multan", "Sara Khan – Karachi", "Hamza Sheikh – Lahore", "Fatima Noor – Islamabad"].map((u, i) => (
            <div key={i} className="data-row">
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{u}</div>
                <div style={{ fontSize: 11, color: "var(--text3)" }}>0312-{(1000000 + i * 1234567) % 10000000} · Joined 2 weeks ago</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <span className="badge badge-green">Active</span>
                <button className="btn-sm btn-reject">Ban</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {adminTab === "withdrawals" && (
        <div className="section-card">
          <div className="section-title" style={{ marginBottom: 16 }}>💸 Pending Withdrawals</div>
          {[
            { user: "Ahmad Raza – Faisalabad", amount: "49,999", method: "JazzCash" },
            { user: "Nida Khan – Karachi", amount: "52,500", method: "Easypaisa" },
            { user: "Bilal Akram – Lahore", amount: "49,999", method: "Bank" },
          ].map((w, i) => (
            <div key={i} className="data-row">
              <div>
                <div style={{ fontWeight: 700, fontSize: 13 }}>{w.user}</div>
                <div style={{ fontSize: 12, color: "var(--gold2)", fontFamily: "'IBM Plex Mono'" }}>{w.amount} PKR · {w.method}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="btn-sm btn-approve" onClick={() => showToast("✅", `Withdrawal approved for ${w.user.split("–")[0]}`, null)}>Approve</button>
                <button className="btn-sm btn-reject">Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {adminTab === "analytics" && (
        <div className="section-card">
          <div className="section-title" style={{ marginBottom: 20 }}>📈 Platform Analytics</div>
          {[
            { label: "Daily Active Users", value: 847, max: 1000 },
            { label: "Task Completion Rate", value: 78, max: 100 },
            { label: "Withdrawal Approval Rate", value: 95, max: 100 },
            { label: "Referral Conversion Rate", value: 42, max: 100 },
          ].map((a, i) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: "var(--text2)" }}>{a.label}</span>
                <span style={{ fontFamily: "'IBM Plex Mono'", fontWeight: 700 }}>{a.value}{a.label.includes("Rate") ? "%" : ""}</span>
              </div>
              <div className="progress-bar-wrap" style={{ height: 8 }}>
                <div className="progress-bar-fill" style={{ width: `${(a.value / a.max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );

  // ─── MODAL ─────────────────────────────────────────────────────────────────
  const renderModal = () => {
    if (!modal) return null;
    const { video, action } = modal;
    const watchDone = watchTimer >= 30;
    return (
      <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setModal(null)}>
        <div className="modal-card">
          <div className="modal-title">
            {action === "watch" && "▶ Watch Video Task"}
            {action === "like" && "👍 Like Video Task"}
            {action === "comment" && "💬 Leave a Comment"}
            {action === "subscribe" && "🔔 Subscribe Task"}
          </div>

          <div style={{ background: "var(--bg2)", borderRadius: 12, padding: 14, marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 28 }}>{video.thumbnail}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{video.title}</div>
              <div style={{ fontSize: 12, color: "var(--text2)", fontFamily: "'IBM Plex Mono'", marginTop: 2 }}>
                Reward: <span style={{ color: "var(--gold2)" }}>+{video.rewards[action]} PKR</span>
              </div>
            </div>
          </div>

          {action === "watch" && (
            <div className="watch-progress">
              <div className="timer-display">{String(Math.floor(watchTimer / 60)).padStart(2, "0")}:{String(watchTimer % 60).padStart(2, "0")}</div>
              <div className="progress-bar-wrap" style={{ marginBottom: 8 }}>
                <div className="progress-bar-fill" style={{ width: `${(watchTimer / 30) * 100}%` }} />
              </div>
              <div className="timer-hint">
                {watchDone ? "✅ Watch time verified! Claim your reward." : `Watch for 30 seconds to verify. (${30 - watchTimer}s remaining)`}
              </div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 8 }}>
                ℹ️ 1 verified view per user · Anti-spam protected
              </div>
            </div>
          )}

          {action === "like" && (
            <div style={{ background: "var(--bg2)", borderRadius: 12, padding: 16, marginBottom: 16, textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>👍</div>
              <div style={{ fontSize: 14, color: "var(--text2)" }}>Open the video and like it, then confirm below.</div>
              <a href={video.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 12, color: "var(--red2)", fontSize: 13, textDecoration: "underline" }}>
                Open YouTube Video ↗
              </a>
            </div>
          )}

          {action === "comment" && <>
            <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 8 }}>
              Write a meaningful comment (min. 10 words, AI-reviewed):
            </div>
            <textarea
              className="comment-box"
              placeholder="Share your genuine thoughts about this video..."
              value={comment}
              onChange={e => setComment(e.target.value)}
            />
            <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 12 }}>
              Word count: {comment.split(" ").filter(w => w).length}/10 minimum · Spam comments are auto-rejected
            </div>
          </>}

          {action === "subscribe" && (
            <div style={{ background: "var(--bg2)", borderRadius: 12, padding: 16, marginBottom: 16, textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🔔</div>
              <div style={{ fontSize: 14, color: "var(--text2)" }}>Subscribe to the channel, then confirm below.</div>
              <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 8 }}>Note: Subscription is optional but rewarded</div>
              <a href={video.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 12, color: "var(--red2)", fontSize: 13, textDecoration: "underline" }}>
                Open YouTube Channel ↗
              </a>
            </div>
          )}

          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setModal(null)}>Cancel</button>
            <button
              className="btn-earn"
              disabled={action === "watch" && !watchDone || action === "comment" && comment.split(" ").filter(w => w).length < 10}
              onClick={completeAction}
            >
              ✓ Claim +{video.rewards[action]} PKR
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ─── NAV ITEMS ──────────────────────────────────────────────────────────────
  const navItems = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "tasks", icon: "🎬", label: "Tasks" },
    { id: "team", icon: "👥", label: "My Team" },
    { id: "withdraw", icon: "💸", label: "Withdraw" },
    { id: "admin", icon: "🔐", label: "Admin Panel" },
  ];

  const pageTitles = {
    dashboard: "Dashboard",
    tasks: "Available Tasks",
    team: "My Team & Referrals",
    withdraw: "Withdraw Earnings",
    admin: "Admin Panel",
  };

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">▶</div>
          <div className="sidebar-logo-text">Tube<span>Earn</span></div>
        </div>
        <div className="nav-section">Main Menu</div>
        {navItems.slice(0, 4).map(n => (
          <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => { setPage(n.id); setSidebarOpen(false); }}>
            <span className="nav-icon">{n.icon}</span>
            {n.label}
          </div>
        ))}
        <div className="nav-section">Management</div>
        {navItems.slice(4).map(n => (
          <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => { setPage(n.id); setSidebarOpen(false); }}>
            <span className="nav-icon">{n.icon}</span>
            {n.label}
            <div className="notif-dot" />
          </div>
        ))}
        <div className="sidebar-balance">
          <div className="balance-label">My Balance</div>
          <div className="balance-amount">{balance.toLocaleString()}<span className="balance-pkr">PKR</span></div>
          <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>{tasksToday}/15 tasks today</div>
        </div>
      </div>

      <div className="overlay-bg" className={sidebarOpen ? "overlay-bg visible" : "overlay-bg"} onClick={() => setSidebarOpen(false)} />

      {/* MAIN */}
      <div className="main-content">
        <div className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>☰</div>
            <div className="page-title">{pageTitles[page]}</div>
          </div>
          <div className="topbar-right">
            <span className="badge badge-green" style={{ fontFamily: "'IBM Plex Mono'", fontSize: 12 }}>
              {balance.toLocaleString()} PKR
            </span>
            <div className="user-badge" onClick={() => setPage("withdraw")}>
              <div className="user-avatar">A</div>
              <div className="user-name">Ali Hassan</div>
            </div>
          </div>
        </div>

        {page === "dashboard" && renderDashboard()}
        {page === "tasks" && renderTasks()}
        {page === "team" && renderTeam()}
        {page === "withdraw" && renderWithdraw()}
        {page === "admin" && renderAdmin()}
      </div>

      {/* MODAL */}
      {renderModal()}

      {/* TOAST */}
      {toast && (
        <div className="toast">
          <span className="toast-icon">{toast.icon}</span>
          <div>
            <div className="toast-msg">{toast.msg}</div>
            {toast.amount && <div className="toast-amount">{toast.amount}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
