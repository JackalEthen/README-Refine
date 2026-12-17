window.__rrCSS = `:host{all:initial}
.rr{
  --bg:#0b0f14;--panel:#0e141b;--panel-2:#121a22;
  --line:#1d2833;--line-2:#16202a;
  --text:#d8e2ec;--muted:#8a97a6;--faint:#566472;
  --accent:#39d353;--cyan:#56d4dd;--amber:#e3b341;
  --font:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif;
  --mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace;
  position:fixed;inset:0;z-index:2147483000;pointer-events:none;
  font-family:var(--font);font-size:14px;color:var(--text);
  -webkit-font-smoothing:antialiased;
}
.rr[data-theme="light"]{
  --bg:#f6f8fa;--panel:#ffffff;--panel-2:#f6f8fa;
  --line:#d0d7de;--line-2:#e6eaef;
  --text:#1f2328;--muted:#57606a;--faint:#8c959f;
  --accent:#1a7f37;--cyan:#0969da;--amber:#9a6700;
  color-scheme:light;
}
.rr *{box-sizing:border-box}
.hidden{display:none!important}

.fab{
  position:fixed;right:24px;bottom:24px;width:48px;height:48px;border-radius:50%;padding:0;
  border:1px solid #235a33;background:linear-gradient(160deg,#12241a,#0d1a14);color:var(--accent);
  display:grid;place-items:center;cursor:grab;touch-action:none;pointer-events:auto;
  box-shadow:0 10px 30px rgba(0,0,0,.6),inset 0 1px 0 rgba(57,211,83,.18);
  transition:transform .16s ease,box-shadow .16s ease,border-color .16s,opacity .2s;
}
.fab:hover{transform:translateY(-2px);border-color:#2f7a43;box-shadow:0 14px 36px rgba(0,0,0,.7),0 0 0 4px rgba(57,211,83,.08)}
.fab:active{cursor:grabbing}
.fab-text{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.75);transform-origin:center;font-family:var(--mono);font-size:12px;font-weight:700;letter-spacing:0;line-height:1;white-space:nowrap;pointer-events:none}
.fab-dot{position:absolute;top:-3px;right:-3px;width:9px;height:9px;border-radius:50%;background:var(--accent);border:2px solid var(--bg);box-shadow:0 0 8px rgba(57,211,83,.9)}
.fab.loading .fab-dot{background:var(--amber);box-shadow:0 0 8px rgba(227,179,65,.9);animation:rrPulse 1s infinite}
.fab.err .fab-dot{background:#f85149;box-shadow:0 0 8px rgba(248,81,73,.9)}
.rr.open .fab{opacity:0;pointer-events:none;transform:scale(.8)}
@keyframes rrPulse{50%{opacity:.35}}

.panel{
  position:fixed;right:24px;bottom:24px;width:376px;height:min(640px,calc(100vh - 48px));
  background:var(--panel);border:1px solid var(--line);border-radius:10px;
  box-shadow:0 24px 64px rgba(0,0,0,.7);display:flex;flex-direction:column;overflow:hidden;
  opacity:0;transform:translateY(14px);pointer-events:none;
  transition:opacity .2s,transform .2s,border-radius .2s;
}
.panel.open{opacity:1;transform:none;pointer-events:auto}
.panel.drawer{right:0;top:0;bottom:0;height:100vh;width:396px;border-radius:0;border-right:none;transform:translateX(20px)}
.panel.drawer.open{transform:none}

.p-head{display:flex;align-items:center;gap:9px;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--panel-2);flex:none}
.p-led{display:flex;gap:5px;flex:none}
.p-led i{width:8px;height:8px;border-radius:50%;display:block}
.p-led i:nth-child(1){background:#ff5f56}  .p-led i:nth-child(2){background:#e3b341}.p-led i:nth-child(3){background:#39d353}
  @keyframes rrLed{0%,100%{opacity:.3;transform:scale(.85)}50%{opacity:1;transform:scale(1.15)}}
  .rr[data-busy="summary"] .p-led i{animation:rrLed 1.1s ease-in-out infinite}
  .rr[data-busy="summary"] .p-led i:nth-child(2){animation-delay:.18s}
  .rr[data-busy="summary"] .p-led i:nth-child(3){animation-delay:.36s}
.p-id{display:flex;align-items:center;gap:8px;min-width:0;margin-left:4px;flex:1}
.p-repo{font-family:var(--mono);font-size:12.5px;color:#c6d2de;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.p-repo b{color:#fff;font-weight:500}
.p-status{font-family:var(--mono);font-size:10.5px;color:var(--accent);display:flex;align-items:center;gap:5px;margin-top:1px}
.p-status i{width:5px;height:5px;border-radius:50%;background:var(--accent);box-shadow:0 0 6px rgba(57,211,83,.9);display:inline-block}
.p-status.work{color:var(--amber)}
.p-status.work i{background:var(--amber);box-shadow:0 0 6px rgba(227,179,65,.9);animation:rrPulse 1s infinite}
.p-status.err{color:#f85149}
.p-status.err i{background:#f85149;box-shadow:0 0 6px rgba(248,81,73,.9)}
.p-actions{margin-left:auto;display:flex;gap:1px;flex:none}
.icon-btn{width:28px;height:28px;border:1px solid transparent;background:transparent;color:var(--muted);border-radius:5px;display:grid;place-items:center;cursor:pointer;transition:all .14s}
.icon-btn:hover{background:var(--line-2);border-color:var(--line);color:var(--text)}
.icon-btn svg{width:15px;height:15px}
#btn-theme .i-sun{display:none}
.rr[data-theme="light"] #btn-theme .i-sun{display:block}
.rr[data-theme="light"] #btn-theme .i-moon{display:none}

.p-scroll{overflow-y:auto;padding:12px 14px 4px;flex:1;min-height:0}
.p-scroll::-webkit-scrollbar{width:7px}
.p-scroll::-webkit-scrollbar-thumb{background:#26313c;border-radius:8px}
.p-scroll::-webkit-scrollbar-track{background:transparent}

.rail{position:relative;padding-left:22px}
.rail::before{content:"";position:absolute;left:5px;top:8px;bottom:14px;width:1px;background:var(--line)}
.node{position:relative;padding:11px 0}
.node::before{content:"";position:absolute;left:-21px;top:16px;width:7px;height:7px;border-radius:50%;background:var(--panel);border:1.5px solid #33414f}
.node.on::before{border-color:var(--accent);background:var(--accent);box-shadow:0 0 8px rgba(57,211,83,.7)}
.lbl{font-family:var(--mono);font-size:10.5px;color:var(--muted);margin-bottom:7px;display:flex;align-items:center;gap:7px}
.lbl em{font-style:normal;color:var(--faint);font-size:10px}
.summary{margin:0;font-size:13px;line-height:1.72;color:#cbd6e1;white-space:pre-wrap}
.points{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px}
.points li{font-size:12.5px;line-height:1.6;color:#c0cdd9;display:flex;gap:8px}
.points li::before{content:">";color:var(--accent);font-family:var(--mono);font-size:11px;line-height:1.7;flex:none}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips span{font-family:var(--mono);font-size:11px;color:#a9d5c0;background:rgba(57,211,83,.07);border:1px solid rgba(57,211,83,.2);border-radius:4px;padding:2px 8px}
.code{background:#080c11;border:1px solid var(--line);border-radius:6px;padding:11px 13px;margin:0;font-family:var(--mono);font-size:11.5px;line-height:1.75;color:#9fb3c7;overflow-x:auto;white-space:pre-wrap;word-break:break-word}
.ask .msg{font-size:12.5px;line-height:1.6;padding:9px 11px;margin-bottom:8px;max-width:92%;border:1px solid var(--line);white-space:pre-wrap;word-break:break-word}
.ask .user{margin-left:auto;background:rgba(86,212,221,.07);border-color:rgba(86,212,221,.24);color:#cdeef1;border-radius:6px 6px 2px 6px}
.ask .bot{background:var(--panel-2);color:#c0cdd9;border-radius:6px 6px 6px 2px}
.ask .msg.typing{color:var(--faint);font-family:var(--mono);font-size:11px}

.p-foot{display:flex;align-items:center;gap:9px;padding:8px 12px;border-top:1px solid var(--line);background:var(--panel-2);flex:none}
.chip-btn{font-family:var(--mono);font-size:10.5px;color:var(--muted);background:transparent;border:1px solid var(--line);border-radius:4px;padding:3px 8px;cursor:pointer;white-space:nowrap}
.chip-btn:hover{color:var(--accent);border-color:#2f7a43}
.chip-btn.on{color:var(--accent);border-color:#2f7a43;background:rgba(57,211,83,.08)}
.p-foot .spacer{flex:1}
.model{font-family:var(--mono);font-size:10.5px;color:var(--faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:130px}
.p-input{display:flex;gap:7px;padding:9px 11px 11px;border-top:1px solid var(--line);background:#080c11;flex:none}
.p-input .prompt{color:var(--accent);font-family:var(--mono);font-size:14px;align-self:center;flex:none}
.p-input input{flex:1;min-width:0;background:transparent;border:none;color:#dbe6f1;font-size:12.5px;font-family:var(--mono);outline:none}
.p-input input::placeholder{color:var(--faint)}
.p-input input:disabled{opacity:.55}
.send{width:32px;height:32px;border:1px solid #235a33;border-radius:5px;background:#10241a;color:var(--accent);display:grid;place-items:center;cursor:pointer;flex:none}
.send:hover{background:#163324}
.send:disabled{opacity:.45;cursor:default}
.send svg{width:15px;height:15px}

.empty{padding:26px 8px;text-align:center}
.empty .big{font-family:var(--mono);font-size:13px;color:var(--text);margin-bottom:6px}
.empty p{font-size:12px;line-height:1.7;color:var(--muted);margin:0 auto 16px;max-width:270px}
.primary{font-family:var(--mono);font-size:12px;color:#08120c;background:var(--accent);border:1px solid var(--accent);border-radius:5px;padding:8px 14px;cursor:pointer}
.primary:hover{filter:brightness(1.08)}
.primary:disabled{opacity:.5;cursor:default}
.ghost{font-family:var(--mono);font-size:11px;color:var(--muted);background:transparent;border:1px solid var(--line);border-radius:5px;padding:6px 10px;cursor:pointer;margin-left:6px}
.ghost:hover{color:var(--text);border-color:var(--line2)}

.banner{display:flex;gap:8px;align-items:flex-start;font-size:11.5px;line-height:1.5;color:var(--amber);background:rgba(227,179,65,.08);border:1px solid rgba(227,179,65,.25);border-radius:6px;padding:8px 10px;margin-bottom:10px}
.banner a,.banner button{color:var(--accent);background:none;border:none;padding:0;font:inherit;cursor:pointer;text-decoration:underline}
.sk{height:9px;border-radius:3px;background:var(--line);margin:9px 0;animation:rrPulse 1.1s infinite}
.sk:nth-child(2){width:88%}.sk:nth-child(3){width:74%}.sk:nth-child(4){width:52%}

.setting{margin-bottom:12px}
.setting label{display:block;font-family:var(--mono);font-size:10.5px;color:var(--muted);margin-bottom:5px}
.setting input,.setting select,.setting textarea{width:100%;background:#080c11;border:1px solid var(--line);border-radius:5px;padding:8px 10px;color:var(--text);font-size:12px;font-family:var(--mono);outline:none}
.setting textarea{min-height:64px;resize:vertical;font-size:11px;line-height:1.6}
.setting input:focus,.setting select:focus,.setting textarea:focus{border-color:#2f7a43;box-shadow:0 0 0 2px rgba(57,211,83,.1)}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.settings-head{display:flex;align-items:center;gap:8px;margin-bottom:13px;font-family:var(--mono)}
.settings-head b{font-size:12px;color:var(--text);font-weight:500}
.back{background:transparent;border:1px solid var(--line);color:var(--muted);cursor:pointer;display:grid;place-items:center;width:26px;height:26px;border-radius:4px}
.back:hover{color:var(--accent);border-color:#2f7a43}
.set-actions{display:flex;align-items:center;gap:8px;margin:4px 0 16px}
.note{font-family:var(--mono);font-size:10.5px;color:var(--faint);line-height:1.6;margin-top:8px}

.hist{flex:1;min-height:0;background:var(--panel);display:flex;flex-direction:column}
.hist-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--panel-2);flex:none}
.hist-head b{font-family:var(--mono);font-size:12px;font-weight:600}
.hist-count{font-family:var(--mono);font-size:10px;color:var(--faint)}
.hist-head .icon-btn{margin-left:auto}
.hist-list{flex:1;min-height:0;overflow-y:auto;padding:9px 10px;display:flex;flex-direction:column;gap:6px}
.hist-list::-webkit-scrollbar{width:7px}
.hist-list::-webkit-scrollbar-thumb{background:#26313c;border-radius:8px}
.hist-row{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--line);background:var(--panel-2);border-radius:6px;padding:8px}
.hist-check{width:14px;height:14px;margin:2px 0 0;accent-color:var(--accent);flex:none;cursor:pointer}
.hist-open{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;text-align:left;background:none;border:0;padding:0;color:var(--text);cursor:pointer;font-family:inherit}
.hist-open:hover .hist-name{color:var(--accent)}
.hist-top{display:flex;align-items:center;gap:6px;min-width:0}
.hist-badge{font-family:var(--mono);font-size:9px;color:var(--accent);border:1px solid rgba(57,211,83,.28);background:rgba(57,211,83,.07);border-radius:3px;padding:1px 5px;flex:none}
.hist-name{font-family:var(--mono);font-size:11.5px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hist-meta{font-family:var(--mono);font-size:9.5px;color:var(--muted);line-height:1.5}
.hist-sum{font-size:11px;line-height:1.55;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hist-empty{padding:30px 12px;text-align:center;font-size:11.5px;color:var(--muted);line-height:1.7}
.hist-foot{display:flex;align-items:center;gap:8px;padding:9px 11px;border-top:1px solid var(--line);background:var(--panel-2);flex:none}
.hist-foot .ghost{margin-left:0}
.hist-foot .ghost:disabled{opacity:.45;cursor:default}

.toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(10px);background:var(--panel);border:1px solid var(--line);border-left:2px solid var(--accent);border-radius:5px;padding:9px 13px;font-size:12px;color:var(--text);box-shadow:0 12px 30px rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:.2s;max-width:min(420px,90vw);z-index:2147483001}
.toast.show{opacity:1;transform:translateX(-50%)}
.toast.bad{border-left-color:#f85149}

.rr[data-theme="light"] .fab{background:linear-gradient(160deg,#ffffff,#f0f6f2);border-color:#b7e0c4;color:#1a7f37;box-shadow:0 10px 26px rgba(31,41,55,.12),inset 0 1px 0 #fff}
.rr[data-theme="light"] .fab:hover{border-color:#8fd0a4;box-shadow:0 14px 30px rgba(31,41,55,.16),0 0 0 4px rgba(26,127,55,.08)}
.rr[data-theme="light"] .fab-dot{border-color:#fff}
.rr[data-theme="light"] .panel{box-shadow:0 20px 50px rgba(31,41,55,.16)}
.rr[data-theme="light"] .p-repo{color:#424a53}
.rr[data-theme="light"] .p-repo b{color:#1f2328}
.rr[data-theme="light"] .p-scroll::-webkit-scrollbar-thumb{background:#c9d1d9}
.rr[data-theme="light"] .node::before{border-color:#afb8c1;background:#fff}
.rr[data-theme="light"] .summary{color:#24292f}
.rr[data-theme="light"] .points li{color:#24292f}
.rr[data-theme="light"] .chips span{color:#116329;background:rgba(26,127,55,.06);border-color:rgba(26,127,55,.25)}
.rr[data-theme="light"] .code{background:#f6f8fa;color:#3d444d}
.rr[data-theme="light"] .ask .user{background:rgba(9,105,218,.06);border-color:rgba(9,105,218,.22);color:#0a3069}
.rr[data-theme="light"] .ask .bot{color:#24292f}
.rr[data-theme="light"] .p-input{background:#ffffff}
.rr[data-theme="light"] .p-input input{color:#1f2328}
.rr[data-theme="light"] .send{background:#eaf5ee;border-color:#b7e0c4;color:#1a7f37}
.rr[data-theme="light"] .send:hover{background:#ddf0e3}
.rr[data-theme="light"] .setting input,.rr[data-theme="light"] .setting select,.rr[data-theme="light"] .setting textarea{background:#ffffff}
.rr[data-theme="light"] .setting input:focus,.rr[data-theme="light"] .setting select:focus,.rr[data-theme="light"] .setting textarea:focus{border-color:#1a7f37;box-shadow:0 0 0 2px rgba(26,127,55,.1)}
.rr[data-theme="light"] .chip-btn:hover,.rr[data-theme="light"] .chip-btn.on,.rr[data-theme="light"] .ghost:hover,.rr[data-theme="light"] .back:hover{border-color:#8fd0a4}
.rr[data-theme="light"] .primary{color:#fff}
.rr[data-theme="light"] .hist-badge{color:#116329;border-color:rgba(26,127,55,.3);background:rgba(26,127,55,.06)}
.rr[data-theme="light"] .hist-list::-webkit-scrollbar-thumb{background:#c9d1d9}
.rr[data-theme="light"] .toast{box-shadow:0 12px 30px rgba(31,41,55,.18)}

.rel{border:1px solid var(--line);border-radius:8px;background:var(--panel-2);margin-bottom:10px;overflow:hidden}
.rel-head{display:flex;align-items:center;gap:8px;padding:7px 9px;min-width:0}
.rel-label{font-family:var(--mono);font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--faint);flex:none}
.rel-tag{font-family:var(--mono);font-size:11px;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rel-copy{margin-left:auto;flex:none;font-family:var(--mono);font-size:9px;color:var(--muted);background:transparent;border:1px solid var(--line);border-radius:5px;padding:2px 6px;cursor:pointer}
.rel-copy:hover{color:var(--accent);border-color:var(--accent)}
.rel-list{border-top:1px solid var(--line)}
.rel-list summary{list-style:none;cursor:pointer;padding:6px 9px;font-family:var(--mono);font-size:9px;color:var(--muted);letter-spacing:.08em;text-transform:uppercase;display:flex;align-items:center;gap:6px}
.rel-list summary::-webkit-details-marker{display:none}
.rel-list summary svg{width:11px;height:11px;color:var(--accent);flex:none}
.rel-list summary .chev-d{display:none}
.rel-list[open] summary .chev-r{display:none}
.rel-list[open] summary .chev-d{display:inline}
.rel-item{display:flex;align-items:center;gap:8px;padding:5px 9px;border-top:1px solid var(--line)}
.rel-name{font-family:var(--mono);font-size:10px;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rel-item .rel-copy{margin-left:auto}

@media (max-width:520px){
  .panel{right:12px;left:12px;bottom:12px;width:auto;height:calc(100vh - 24px)}
  .panel.drawer{left:0;right:0;width:100vw}
}
`;
