import{C as e,D as t,E as n,F as r,I as i,L as a,M as o,N as s,O as c,P as l,R as u,S as d,T as f,_ as p,a as m,b as h,c as g,d as _,g as v,h as y,i as b,k as x,l as S,m as C,n as w,o as ee,p as te,r as T,s as E,t as D,u as O,v as k,w as ne,x as A,y as j}from"./index-BMVdpe9S.js";import{a as M,c as N,d as re,i as P,l as F,n as I,o as ie,r as L,s as R,t as ae,u as z}from"./annotations-C-4dDUuM.js";function B(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function V(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function H(e){if(L(e))return`整章总评`;let t=F(e.block_id),n=e.end_block_id?F(e.end_block_id):t;return t&&n&&n!==t?`第 ${t}–${n} 段`:t?`第 ${t} 段`:e.block_id||`正文`}function U({bookTitle:e=`未命名作品`,chapters:t=[],notes:n=[],scope:r=`chapter`,currentChapter:i=null}){if(!n.length)return``;let a=new Map(t.map(e=>[e.id,e])),o=new Map(t.map((e,t)=>[e.id,t])),s=[...n].sort((e,t)=>{let n=(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0);if(n!==0)return n;let r=+!L(e),i=+!L(t);return r===i?F(e.block_id)-F(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)):r-i}),c=[r===`chapter`&&i?`### 《${e}》${M(i)} · 修改意见（共 ${s.length} 条）`:`### 《${e}》全书修改意见（共 ${s.length} 条）`,``],l=null,u=0;for(let e of s){let t=a.get(e.chapter_id);r!==`chapter`&&e.chapter_id!==l&&(l!==null&&c.push(``),c.push(`#### ${t?M(t):`未知章节`}`),l=e.chapter_id),u+=1;let n=H(e),i=P(e)?`读者划线`:`${e.category}｜${e.severity}`,o=P(e)?`（读者仅划线，未留文字）`:e.comment.trim();if(L(e))c.push(`${u}. [${n}｜${i}] ${o}`);else{let t=String(e.quote||``).replace(/\s+/g,` `).trim();c.push(`${u}. [${n}｜${i}]`),c.push(`   > 原文：「${t}」`),c.push(`   意见：${o}`)}}return c.join(`
`)}function oe({version:t,chapters:n,annotations:r,decisions:i,memberName:a}){let o=t.book?.title||`未命名作品`,s=new Map(n.map(e=>[e.id,e])),c=new Map(i.map(e=>[e.annotation_id,e])),l=[`# 《${o}》批注汇总`,``,`- 版本：${t.label}`,`- 正文集合指纹：${t.collection_sha256}`,`- 导出人：${e(a,`owner`)}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 批注总数：${r.length}`,``];for(let t of[...r].sort((e,t)=>(s.get(e.chapter_id)?.number||0)-(s.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let n=s.get(t.chapter_id),r=c.get(t.id),i=H(t);l.push(`## ${n?M(n):`未知章节`}`,``,`- 类型：${t.kind===`highlight`?`读者划线`:t.category}`,`- 级别：${t.kind===`highlight`?`—`:t.severity}`,`- 记录人：${e(t.author_name)}`,`- 位置：${i}`,`- 处理：${r?.disposition??`待定`}`,``,...L(t)?[]:[`> ${t.quote.replace(/\n/g,`
> `)}`,``],t.comment,r?.response?`\n作者备注：${r.response}`:``,``)}V(`${o}-批注汇总-${B()}.md`,l.join(`
`),`text/markdown;charset=utf-8`)}function se(e){V(`${e.version?.book?.title||`未命名作品`}-批注备份-${B()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var W={必须修:`must`,建议:`suggest`,疑问:`ask`},G=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],ce=[`必须修`,`建议`,`疑问`];function le({bookTitle:t,version:n,member:r,members:i,chapters:a,sessionUserId:o,isEditor:c,multiEditor:l,availableBooks:u=[]}){let d=u.length>1,f=e(r.display_name,r.role),p=c?`作者`:`同看`,m=f===p?f:`${f} · ${p}`,h=d?u.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-switch-book="${s(e.slug)}" class="book-item${e.active?` is-active`:``}">
        <span class="book-item__seal" aria-hidden="true">${s(Array.from(e.title)[0]||`书`)}</span>
        <span class="book-item__info">
          <strong>《${s(e.title)}》</strong>
          <small>${e.hanCount?`${N(e.hanCount)} 字`:``}${e.label?`${e.hanCount?` · `:``}${s(e.label)}`:``}</small>
        </span>
        <span class="book-item__mark">${e.active?y(`check`):``}</span>
      </button>`).join(``):``,_=d?`
      <div class="book-switch">
        <button id="open-books" class="book-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="book-menu" title="切换作品">
          ${j(t)}
          <span class="book-trigger__text">
            <strong>《${s(t)}》</strong>
          </span>
          ${y(`chevronDown`)}
        </button>
        <div id="book-menu" class="book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="book-pop__head">全部作品 · ${u.length} 本</p>
          <div class="book-pop__list">${h}</div>
        </div>
      </div>`:`
      <div class="book-static">
        ${j(t)}
        <strong>《${s(t)}》</strong>
      </div>`;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-left">
          <button id="toggle-toc" class="tool tool--icon d-pane-btn" type="button" aria-pressed="true" title="收起或展开目录（快捷键 [）" aria-label="切换目录栏">${y(`panelLeft`)}</button>
          <div class="d-brand">${_}</div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>

        <div class="d-actions">
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog" aria-label="搜索全文" title="搜索全文（Ctrl+K）">${y(`search`)}<span class="tool-label">搜索</span></button>
          ${c?`<button id="open-dossier" class="tool" type="button" aria-pressed="false" aria-controls="dossier-drawer" aria-label="设定卷宗" title="查看人物、伏笔与大纲设定（快捷键 D）">${y(`dossier`)}<span class="tool-label">设定</span></button>`:``}
          ${c?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog" aria-label="邀请试读" title="邀请朋友试读">${y(`send`)}<span class="tool-label">试读</span></button>`:``}
          <button id="quick-theme" class="tool tool--icon" type="button" data-quick-theme aria-label="切换夜间模式" title="切换夜间模式">${y(`moon`)}</button>
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置" title="阅读设置">${y(`type`)}</button>
          <button id="toggle-notes" class="tool tool--icon d-pane-btn d-notes-toggle" type="button" aria-pressed="true" title="收起或展开批注栏（快捷键 ]）" aria-label="切换批注栏">${y(`panelRight`)}<b id="toggle-notes-count" hidden></b></button>
          <div class="menu">
            <button id="open-menu" class="tool tool--avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu" aria-label="账号与导出" title="账号与导出">${g(i,o,f)}<span class="tool-label">${s(f)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" aria-label="账号与导出" hidden>
              <p class="menu-pop__head">${s(m)}</p>
              ${c?`<button id="open-owner-link" type="button" role="menuitem">${y(`lock`)}<span>免密书签入口</span></button>`:``}
              <button id="export-review" type="button" role="menuitem">${y(`download`)}<span>导出批注</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${y(`download`)}<span>导出备份</span><small>.json</small></button>
              <hr />
              <button id="sign-out" type="button" role="menuitem" class="menu-danger"><span>退出登录</span></button>
            </div>
          </div>
        </div>
        <div class="d-read-progress" aria-hidden="true"><i id="desk-read-progress"></i></div>
      </header>

      <main class="review-grid">
        <aside class="chapter-index" aria-label="目录">
          <div class="pane-head pane-head--stack">
            <div class="pane-head__row">
              <h2>目录</h2>
              <small>${a.length} 章 · ${N(n.han_count)} 字</small>
            </div>
            ${n.label?`<p class="version-caption" title="${s(n.label)}">${s(n.label)}</p>`:``}
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <div class="index-progress" title="${l?`已提交进度`:`已审阅进度`}">
              <span id="review-progress">0 / ${a.length}</span>
              <i><b id="review-progress-bar"></b></i>
            </div>
            <p class="status-legend">${l?`<span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span><span><i class="st" data-state="open"></i>可对照</span>`:`<span><i class="st" data-state="draft"></i>未审</span><span><i class="st" data-state="done"></i>已审</span>`}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${y(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${y(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${y(`right`)}</button>
              <button id="find-clear" class="text-button" type="button">清除</button>
            </div>
          </div>
          <div class="paper">
            <header class="paper-head">
              <p id="chapter-kicker" class="paper-kicker"></p>
              <h1 id="chapter-title"></h1>
              <p id="chapter-meta" class="paper-meta"></p>
            </header>
            <article id="manuscript" class="manuscript"></article>
            <nav class="chapter-turn" aria-label="章节翻页">
              <button id="previous-chapter" class="turn-card turn-card--prev" type="button">
                ${y(`left`)}
                <span class="turn-card__body"><small>上一章</small><strong id="previous-chapter-name"></strong></span>
              </button>
              <span id="chapter-position" class="turn-pos"></span>
              <button id="next-chapter" class="turn-card turn-card--next" type="button">
                <span class="turn-card__body"><small>下一章</small><strong id="next-chapter-name"></strong></span>
                ${y(`right`)}
              </button>
            </nav>
          </div>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head pane-head--ledger">
            <h2>批注 <small id="note-count">0</small></h2>
            <div class="ledger-head-actions">
              <button id="add-chapter-note" class="ledger-tool" type="button" title="记录本章整体意见（无需划词）">${y(`plus`)}<span>总评</span></button>
              <button id="copy-notes-ai" class="ledger-tool ledger-tool--accent" type="button" title="一键复制当前视图批注，直接粘贴发给 AI 定点修改">${y(`copy`)}<span>复制给AI</span></button>
              <span id="blind-badge" class="blind-badge" hidden>${y(`lock`)}<span>各自批注</span></span>
            </div>
          </div>
          <div id="submission-state" class="submission-state" hidden></div>
          <div class="ledger-bar">
            <div class="ledger-tabs" role="tablist" aria-label="批注范围">
              <button type="button" role="tab" data-scope="chapter" aria-selected="true">本章</button>
              <button type="button" role="tab" data-scope="all" aria-selected="false">全书</button>
            </div>
            <div id="note-filters" class="ledger-filters" role="group" aria-label="筛选批注">
              <button type="button" data-filter="all" aria-pressed="true">全部</button>
              <button type="button" data-filter="open" aria-pressed="false">待处理</button>
              <button type="button" data-filter="must" aria-pressed="false">必须修</button>
              <button type="button" data-filter="reader" aria-pressed="false" hidden>读者</button>
            </div>
          </div>

          <section id="note-composer" class="note-composer" aria-labelledby="note-composer-title" hidden>
            <form id="note-form" class="note-composer__form">
              <header class="note-composer__head">
                <h3 id="note-composer-title">添加批注</h3>
                <button id="close-composer" type="button" class="icon-button" aria-label="关闭批注输入">${y(`close`)}</button>
              </header>
              <blockquote id="selected-quote" class="quote"></blockquote>
              <fieldset class="field field--compact">
                <legend>类型</legend>
                <div class="chips">${G.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
              </fieldset>
              <fieldset class="field field--compact">
                <legend>级别</legend>
                <div class="seg seg--radio">${ce.map(e=>`<label data-severity="${W[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
              </fieldset>
              <label class="field field--compact">
                <span>意见</span>
                <textarea id="note-comment" rows="3" required placeholder="写下修改建议或疑问…"></textarea>
              </label>
              <p id="note-error" class="form-message" role="alert"></p>
              <div class="note-composer__actions">
                <span class="hint"><kbd>Ctrl</kbd>+<kbd>↵</kbd> 保存</span>
                <span class="spacer"></span>
                <button id="cancel-note" class="button button--sm" type="button">取消</button>
                <button class="button button--accent button--sm" type="submit">保存</button>
              </div>
            </form>
          </section>

          <div id="notes-list" class="notes-list"></div>
          <div class="ledger-submit">
            <button id="submit-chapter" class="button button--review button--block" type="button">${l?`提交本章`:`标为已审`}</button>
            <p id="submit-help"></p>
          </div>
        </aside>
      </main>

      <button id="desk-back-top" class="back-top" type="button" aria-label="回到顶部" title="回到顶部" hidden>${y(`up`)}</button>

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${y(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${y(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${y(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${y(`note`)}<span>添加批注</span><kbd>N</kbd></button>
        <span class="selbar-hint" data-for="locked">本章已锁定</span>
      </div>

      ${c?`
      <div id="dossier-drawer" class="dossier-drawer" role="region" aria-label="作品设定卷宗" hidden>
        <div id="dossier-backdrop" class="dossier-backdrop" aria-hidden="true"></div>
        <aside class="dossier-panel">
          <header class="dossier-head">
            <div class="dossier-head__title">
              <h2>《${s(t)}》设定卷宗</h2>
            </div>
            <div class="dossier-head__actions">
              <button id="dossier-quick-note" class="ledger-tool" type="button" title="发现疏漏时快速记到本章整章总评">${y(`plus`)}<span>记本章疏漏</span></button>
              <button id="close-dossier" type="button" class="icon-button" aria-label="关闭设定卷宗" title="关闭（Esc 或 D）">${y(`close`)}</button>
            </div>
          </header>
          <div class="dossier-search-bar">
            <label class="dossier-search">
              ${y(`search`)}
              <input id="dossier-search" type="search" autocomplete="off" placeholder="搜人物、年龄、时间线、伏笔、EX 编号…" />
            </label>
            <div id="dossier-hit-nav" class="dossier-hit-nav" hidden>
              <small id="dossier-hit-count"></small>
              <button id="dossier-hit-prev" class="icon-button" type="button" aria-label="上一处">${y(`left`)}</button>
              <button id="dossier-hit-next" class="icon-button" type="button" aria-label="下一处">${y(`right`)}</button>
            </div>
          </div>
          <div id="dossier-tabs" class="dossier-tabs" role="tablist" aria-label="设定分类"></div>
          <div id="dossier-jumps" class="dossier-jumps" aria-label="小节跳转" hidden></div>
          <p id="dossier-doc-meta" class="dossier-doc-meta"></p>
          <div id="dossier-body" class="dossier-body"></div>
        </aside>
      </div>`:``}
    </div>

    ${c?`
    <dialog id="owner-link-dialog" class="sheet sheet--compact" aria-labelledby="owner-link-title">
      <section class="sheet-body">
        <header class="sheet-head"><h2 id="owner-link-title">作者免密书签</h2><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
        <p class="sheet-p">将专属链接存为浏览器书签、手机主屏或微信收藏，以后换设备点开直接进案头，不用再输邮箱和密码。公网直接打开原网址仍会被锁在门外。</p>
        <p id="owner-link-status" class="field-help"></p>
        <div id="owner-link-result" class="invite-result" hidden>
          <div class="invite-result__head">
            <strong>专属免密书签链接</strong>
            <span class="invite-result__tip">仅显示本次，请尽快收藏</span>
          </div>
          <div class="invite-result__row">
            <input id="owner-link-url" type="text" readonly aria-label="作者专属免密书签链接" />
            <button id="copy-owner-link" class="button button--ink" type="button">复制</button>
          </div>
        </div>
        <p id="owner-link-message" class="form-message" role="status"></p>
        <div class="sheet-actions">
          <button id="revoke-owner-link" class="text-button text-button--danger" type="button" hidden>停用书签</button>
          <span class="spacer"></span>
          <button id="generate-owner-link" class="button button--accent" type="button">生成免密书签</button>
        </div>
      </section>
    </dialog>`:``}

    ${c?`
    <dialog id="invite-reader-dialog" class="sheet sheet--invite" aria-labelledby="invite-title">
      <section class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请朋友试读</h2><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
        <form id="create-link-form" class="invite-quick">
          <label class="field field--compact">
            <span>微信直达试读链接（免填邮箱，点开即读）</span>
            <div class="invite-quick__row">
              <input id="invite-link-name" name="display_name" type="text" maxlength="40" autocomplete="off" required placeholder="填朋友称呼，如：阿泽" />
              <button class="button button--accent" type="submit">生成链接</button>
            </div>
          </label>
          <p class="field-help invite-quick__help">首次打开自动绑定对方微信，转发给别人无效，也看不到你的批注。</p>
        </form>
        <div id="invite-link-result" class="invite-result" hidden>
          <div class="invite-result__head">
            <strong id="invite-link-who"></strong>
            <span id="invite-link-badge" class="invite-result__tip">已生成专属链接</span>
          </div>
          <div class="invite-result__row">
            <input id="invite-link-url" type="text" readonly aria-label="专属试读链接" />
            <button id="copy-invite-link" class="button button--ink" type="button">复制链接</button>
          </div>
        </div>
        <p id="invite-reader-message" class="form-message" role="status"></p>

        <section class="reader-board" aria-label="试读进度">
          <header class="reader-board__head">
            <h3>试读进度 <small id="reader-board-count"></small></h3>
            <button id="refresh-reader-board" class="text-button reader-board__refresh" type="button">刷新</button>
          </header>
          <div id="reader-board-list" class="reader-board__list"></div>
        </section>

        <details class="invite-alt">
          <summary>或按邮箱发送邀请</summary>
          <form id="invite-reader-form" class="invite-alt__form">
            <div class="invite-alt__grid">
              <label class="field field--compact">
                <span>称呼（选填）</span>
                <input id="invite-reader-alias" name="display_name" type="text" maxlength="40" autocomplete="off" placeholder="如：阿泽" />
              </label>
              <label class="field field--compact">
                <span>对方邮箱</span>
                <input id="invite-reader-email" name="email" type="email" autocomplete="off" required placeholder="name@example.com" />
              </label>
            </div>
            <div class="sheet-actions"><span class="spacer"></span><button class="button" type="submit">发送邮件邀请</button></div>
          </form>
        </details>
      </section>
    </dialog>`:``}

    <dialog id="submit-dialog" class="sheet sheet--compact sheet--confirm" aria-labelledby="submit-title">
      <section class="sheet-body">
        <h2 id="submit-title">确认提交本章？</h2>
        <p id="submit-copy" class="sheet-p"></p>
        <div class="sheet-actions"><span class="spacer"></span><button class="button" type="button" data-close>取消</button><button id="confirm-submit" class="button button--ink" type="button">确认提交</button></div>
      </section>
    </dialog>

    <dialog id="search-dialog" class="sheet sheet--search" aria-labelledby="search-title">
      <section class="sheet-body">
        <header class="sheet-head"><h2 id="search-title" class="visually-hidden">搜索</h2>
          <label class="find find--big">${y(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p></div>
      </section>
    </dialog>

    ${w()}
    ${A}`}function ue({state:e,onCloseMenu:t,onNavigateChapter:n,onPatchHighlights:r}){function a(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=O(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=E(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,r(t,{force:!0}),t&&requestAnimationFrame(()=>a(0))}function c(){e.findQuery=``,e.findIndex=0,r(``,{force:!0})}function l(t){let n=E(`#search-results`);if(!t){n.innerHTML=`<p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p>`;return}let r=t.toLocaleLowerCase(`zh-CN`),a=0,o=e.chapters.flatMap(n=>{let i=n.content.toLocaleLowerCase(`zh-CN`),o=i.indexOf(r),s=n.title.toLocaleLowerCase(`zh-CN`).includes(r);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=i.indexOf(r,e+r.length))c+=1;return a+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),n.innerHTML=o.length?`<p class="search-summary">找到 ${a} 处（共 ${o.length} 章）</p>`+o.map(({chapter:e,isCurrent:n,count:r,snippet:a})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${s(M(e))}${n?`<em class="search-tag">本章</em>`:``}</strong><small>${r} 处</small></span><span class="search-snippet">${i(a,t)}</span></button>`).join(``):`<p class="search-empty">没找到“${s(t)}”，换个词试试。</p>`}function u(n=``){t(),p(`search-dialog`),requestAnimationFrame(()=>{let t=E(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,l(r)),t.focus(),t.select()})}return E(`#open-search`).addEventListener(`click`,u),E(`#dialog-search`).addEventListener(`input`,e=>l(e.target.value.trim())),E(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex-1+t.length)%t.length)}),E(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex+1)%t.length)}),E(`#find-clear`).addEventListener(`click`,c),E(`#search-results`).addEventListener(`click`,t=>{let r=t.target.closest(`[data-result]`);if(!r)return;let i=E(`#dialog-search`).value.trim(),a=Number(r.dataset.result);_(`search-dialog`),a!==e.chapter.number&&n(a),o(i)}),{open:u,clear:c}}function de(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function fe(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function K(e){let t=E(`#note-error`);t&&(t.textContent=e,t.dataset.kind=e?`error`:``)}function pe(e){try{let t=JSON.parse(localStorage.getItem(e)||`[]`);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function q(e,t){try{localStorage.setItem(e,JSON.stringify([...t]))}catch{}}function me({state:t,session:n,member:r,version:i,bookTitle:a,isChapterSubmitted:c,canCompareChapter:l,onHideSelbar:m,onDataChanged:v,onLocateNote:b,onSetMobilePane:x,onEnsureNotesVisible:S,onHoverNote:C,onCopyText:w,onReviewStatusChanged:ee}){let te=`zensia-solo-reviewed-v1:${i.id}:${n.user.id}`,T=`zensia-solo-resolved-v1:${i.id}:${n.user.id}`,D=pe(te),O=pe(T);function k(){return d(t.members).length<=1}function A(e){return c(e)?!0:k()&&D.has(e)}function j(e,t){return t&&(t.disposition===`采纳`||t.disposition===`不采纳`||t.disposition===`已解决`)?!0:k()&&O.has(e.id)}function M(e){return ne(r.role)?!f(t.members,e.author_id)||l(e.chapter_id):!1}function N(){let e=new Map(t.decisions.map(e=>[e.annotation_id,e]));return t.annotations.filter(e=>t.noteScope===`all`||e.chapter_id===t.chapter.id).filter(n=>t.noteFilter===`must`?n.severity===`必须修`&&f(t.members,n.author_id):t.noteFilter===`reader`?!f(t.members,n.author_id):t.noteFilter!==`open`||!j(n,e.get(n.id)))}function re(e){let n=new Map(t.chapters.map((e,t)=>[e.id,t]));return[...e].sort((e,r)=>{if(t.noteScope===`all`){let t=(n.get(e.chapter_id)??0)-(n.get(r.chapter_id)??0);if(t!==0)return t}let i=+!L(e),a=+!L(r);return i===a?F(e.block_id)-F(r.block_id)||(e.start_offset??0)-(r.start_offset??0)||String(e.created_at).localeCompare(String(r.created_at)):i-a})}function R({title:e,selection:n,editId:r=null,category:i=null,severity:a=`建议`,comment:o=``}){t.editId=r,t.selection=n,m(),S?.();let s=E(`#note-composer`);if(!s)return;let c=n?.blockId===I;E(`#note-composer-title`).textContent=e;let l=E(`#selected-quote`);l&&(l.hidden=c,l.textContent=c?``:n?.quote||``),de(`category`,i||(c?`节奏`:t.lastCategory||`文笔`)),de(`severity`,a||`建议`);let u=E(`#note-comment`);u&&(u.placeholder=c?`写下对本章节奏、结构或整体感觉的意见…`:`写下修改建议或疑问…`,u.value=o||``),K(``),s.hidden=!1,window.matchMedia(`(max-width: 63.99rem)`).matches&&x(`notes`),requestAnimationFrame(()=>{u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))})}function z(){let e=E(`#note-composer`);e&&(e.hidden=!0),t.editId=null,t.selection=null,K(``)}function B(){t.selection&&R({title:`添加批注`,selection:t.selection,category:t.lastCategory||`文笔`,severity:`建议`,comment:``})}function V(){if(c(t.chapter.id)){h(`本章已锁定，无法再添批注`);return}R({title:`整章总评 · ${ie(t.chapter)}`,selection:{chapterId:t.chapter.id,blockId:I,endBlockId:I,startOffset:null,endOffset:null,prefix:null,suffix:null,quote:`整章总评`},category:`节奏`,severity:`建议`,comment:``})}function H(){let r=E(`#notes-list`);if(!r)return;let i=new Map(t.decisions.map(e=>[e.annotation_id,e])),a=t.annotations.filter(e=>e.chapter_id===t.chapter.id).length,o=t.annotations.some(e=>!f(t.members,e.author_id)),l=document.querySelector(`#note-filters [data-filter="reader"]`);l&&(l.hidden=!o,!o&&t.noteFilter===`reader`&&(t.noteFilter=`all`,document.querySelectorAll(`#note-filters [data-filter]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.filter===`all`))}))),E(`#note-count`).textContent=String(a);let u=E(`#mobile-note-count`);u&&(u.hidden=a===0,u.textContent=String(a));let d=E(`#toggle-notes-count`);d&&(d.hidden=a===0,d.textContent=String(a));let p=N(),m=E(`#copy-notes-ai`);m&&(m.disabled=p.length===0);let h=re(p),_=k();r.innerHTML=h.map(r=>{let a=t.chapters.find(e=>e.id===r.chapter_id),o=r.author_id===n.user.id,l=i.get(r.id),u=M(r),d=!f(t.members,r.author_id),p=L(r),m=j(r,l),h=d?`reader`:W[r.severity]||`ask`,v=d&&P(r),b=v?`仅划线`:r.comment,x=e(r.author_name,d?`reviewer`:`owner`),S=!!(l&&(!u||l.response)),C=p?0:F(r.block_id);return`<article class="note-card" data-note-id="${s(r.id)}" data-own="${o}" data-severity="${h}" data-chapter-note="${p}" data-resolved="${m}" ${r.id===t.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${p?`<span class="sev sev--chapter">整章总评</span>`:``}
          ${d?`<span class="sev sev--reader">读者笔记</span>`:`<span class="sev sev--${h}">${s(r.severity)}</span><span class="note-cat">${s(r.category)}</span>`}
          ${C?`<span class="note-para">P${C}</span>`:``}
          ${t.noteScope===`all`&&a?`<span class="note-where">${s(ie(a))}</span>`:``}
          <span class="note-who">${g(t.members,r.author_id,x)}${o?`我`:s(x)}</span>
        </header>
        ${p?``:`<blockquote class="quote quote--${o?`own`:`peer`}">${s(r.quote)}</blockquote>`}
        <p class="note-body${v?` note-body--quiet`:``}">${s(b)}</p>
        ${S?`<p class="decision-line" data-disposition="${l.disposition===`采纳`?`accept`:`reject`}">${y(l.disposition===`采纳`?`check`:`close`)}<span>${s(l.disposition)}${l.response?` · ${s(l.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          ${p?``:`<button type="button" data-action="locate">看原文</button>`}
          ${o&&!c(r.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${_&&o?`<span class="spacer"></span><button type="button" class="resolve-btn" data-action="toggle-resolve" aria-pressed="${m}">${y(`check`)}<span>${m?`已处理`:`标已处理`}</span></button>`:``}
          ${u?`<span class="spacer"></span><span class="decide" role="group" aria-label="处理意见"><button type="button" data-action="accept" aria-pressed="${l?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${l?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty"><p>${t.noteFilter===`all`?t.noteScope===`chapter`?`本章尚无批注`:`全书尚无批注`:`当前筛选下没有批注`}</p><p class="empty__sub">${t.noteFilter===`all`?t.noteScope===`chapter`&&!c(t.chapter.id)?`划选正文即可批注，或点右上「总评」。`:``:`切回「全部」可查看其他条目。`}</p></div>`}function oe(){let r=E(`#submission-state`);if(!r)return;let i=t.submissions.filter(e=>e.chapter_id===t.chapter.id),a=i.some(e=>e.user_id===n.user.id),o=d(t.members),c=o.length<=1,u=l(t.chapter.id),p=A(t.chapter.id),m=E(`#submit-chapter`),h=E(`#submit-help`);if(c)a?(m.disabled=!0,m.dataset.reviewed=`true`,m.innerHTML=`${y(`check`)}<span>本章已锁定</span>`,h.textContent=`该章曾以旧模式提交锁定。`,h.hidden=!1):(m.disabled=!1,m.dataset.reviewed=String(p),m.innerHTML=p?`${y(`check`)}<span>本章已审 · 点击取消</span>`:`标为本章已审`,h.textContent=p?`可随时继续添改批注。`:`仅记审阅进度，不锁定批注。`,h.hidden=!1);else{m.disabled=a,m.dataset.reviewed=String(a),m.innerHTML=a?`${y(`check`)}<span>本章已提交</span>`:`提交本章`;let e=a?u?``:`等其他人也提交后就能对照批注。`:`提交后不再改动，大家都提交后开放对照。`;h.textContent=e,h.hidden=!e}let _=E(`#add-chapter-note`);_&&(_.disabled=a);let v=E(`#blind-badge`);v&&(v.hidden=c,v.innerHTML=u?`${y(`eye`)}<span>可对照</span>`:`${y(`lock`)}<span>各自批注</span>`,v.dataset.open=String(u));let b=t.annotations.filter(e=>e.chapter_id===t.chapter.id&&!f(t.members,e.author_id)).length,x=!c;if(r.hidden=!x&&b===0,r.hidden)r.innerHTML=``;else{let c=o.some(e=>e.user_id===n.user.id)?o:[...o,...t.members.filter(e=>e.user_id===n.user.id)];r.innerHTML=`${x?`<ul class="people">${c.map(r=>{let o=r.user_id===n.user.id,c=i.some(e=>e.user_id===r.user_id),l=c?`已提交`:o?`在看`:a?`还没交`:`未公开`,u=c?`done`:o?`draft`:a?`waiting`:`sealed`,d=e(r.display_name,r.role);return`<li data-state="${u}">${g(t.members,r.user_id,d)}<span class="people__name">${o?`我`:s(d)}</span><span class="people__state">${l}</span></li>`}).join(``)}</ul>`:``}${b?`<p class="reader-note-line">${y(`mark`)}<span>试读笔记 ${b} 条</span></p>`:``}`}let S=c?t.chapters.filter(e=>A(e.id)).length:new Set(t.submissions.filter(e=>e.user_id===n.user.id).map(e=>e.chapter_id)).size;E(`#review-progress`).textContent=`${c?`已审`:`已提交`} ${S}/${t.chapters.length}`;let C=E(`#review-progress-bar`);C&&(C.style.transform=`scaleX(${t.chapters.length?S/t.chapters.length:0})`)}return E(`#selbar-annotate`)?.addEventListener(`click`,B),E(`#add-chapter-note`)?.addEventListener(`click`,V),E(`#close-composer`)?.addEventListener(`click`,z),E(`#cancel-note`)?.addEventListener(`click`,z),E(`#copy-notes-ai`)?.addEventListener(`click`,async()=>{let e=N();if(!e.length)return h(`当前没有可复制的批注`);let n=U({bookTitle:a,chapters:t.chapters,notes:e,scope:t.noteScope,currentChapter:t.chapter}),r=await w?.(n);h(r?`已复制 ${e.length} 条批注，直接粘贴发给 AI 即可`:`剪贴板受限，请改用右上角菜单导出 .md`,r?`success`:`error`)}),E(`#notes-list`).addEventListener(`mouseover`,e=>{let t=e.target.closest(`[data-note-id]`);C?.(t?t.dataset.noteId:null)}),E(`#notes-list`).addEventListener(`mouseleave`,()=>C?.(null)),E(`#notes-list`).addEventListener(`click`,async e=>{let r=e.target.closest(`[data-note-id]`);if(!r)return;let a=t.annotations.find(e=>e.id===r.dataset.noteId);if(!a)return;let s=e.target.closest(`[data-action]`);if(!s){!e.target.closest(`button, a`)&&!L(a)&&b(a);return}let c=s.dataset.action;if(c===`locate`)b(a);else if(c===`toggle-resolve`)O.has(a.id)?O.delete(a.id):O.add(a.id),q(T,O),H();else if(c===`edit`)R({title:L(a)?`编辑整章总评`:`编辑批注`,editId:a.id,selection:{quote:a.quote,blockId:a.block_id,endBlockId:a.end_block_id||a.block_id,startOffset:a.start_offset,endOffset:a.end_offset,prefix:a.prefix,suffix:a.suffix,chapterId:a.chapter_id},category:a.category,severity:a.severity,comment:a.comment});else if(c===`delete`){let{error:e}=await u.from(`annotations`).delete().eq(`id`,a.id);if(e)return h(`删除失败：${o(e)}`,`error`);O.delete(a.id),q(T,O),t.editId===a.id&&z(),await v(),h(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await ae({base:{versionId:a.version_id,authorId:a.author_id,authorName:a.author_name,category:a.category,severity:a.severity,comment:a.comment},anchor:{chapterId:a.chapter_id,blockId:a.block_id,endBlockId:a.end_block_id||a.block_id,startOffset:a.start_offset,endOffset:a.end_offset,prefix:a.prefix,suffix:a.suffix,quote:a.quote},kind:a.kind||`review`});if(e.error)return h(`恢复失败：${o(e.error)}`,`error`);await v(),h(`已恢复`,`success`)}}})}else if(c===`accept`||c===`reject`){let e=c===`accept`?`采纳`:`不采纳`,{error:t}=await u.from(`annotation_decisions`).upsert({annotation_id:a.id,version_id:i.id,decided_by:n.user.id,disposition:e},{onConflict:`annotation_id`});if(t)return h(`没能保存：${o(t)}`,`error`);await v()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{t.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),H()})),document.querySelectorAll(`#note-filters [data-filter]`).forEach(e=>e.addEventListener(`click`,()=>{t.noteFilter=e.dataset.filter,document.querySelectorAll(`#note-filters [data-filter]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),H()})),E(`#note-form`).addEventListener(`submit`,async a=>{a.preventDefault();let s=a.currentTarget.querySelector(`[type='submit']`),c=E(`#note-comment`).value.trim();if(!c)return K(`请填写修改建议或疑问。`);if(!t.selection)return K(`刚才选中的文字位置变了，关掉重选一下就好。`);let l=fe(`category`)||`其他`;t.selection.blockId!==`chapter`&&(t.lastCategory=l),s.disabled=!0,s.textContent=`保存中…`;let u=!!t.editId,d=await ae({base:{versionId:i.id,authorId:n.user.id,authorName:e(r.display_name,r.role),category:l,severity:fe(`severity`)||`建议`,comment:c},anchor:t.selection,kind:`review`,editId:t.editId});if(s.disabled=!1,s.textContent=`保存`,d.error)return K(`保存失败：${o(d.error)}`);z(),window.getSelection()?.removeAllRanges(),await v(),h(u?`已更新`:`已保存`,`success`)}),E(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)?(e.preventDefault(),E(`#note-form`).requestSubmit()):e.key===`Escape`&&(e.preventDefault(),z())}),E(`#submit-chapter`).addEventListener(`click`,()=>{if(k()){if(c(t.chapter.id))return;D.has(t.chapter.id)?(D.delete(t.chapter.id),h(`已取消本章已审标记`)):(D.add(t.chapter.id),h(`已标记本章已审`,`success`)),q(te,D),oe(),ee?.();return}let e=t.annotations.filter(e=>e.chapter_id===t.chapter.id&&e.author_id===n.user.id).length;E(`#submit-copy`).textContent=`你在${ie(t.chapter)}留了 ${e} 条批注。提交后就不能再改了，等大家都提交后一起对照。`,p(`submit-dialog`)}),E(`#confirm-submit`).addEventListener(`click`,async e=>{e.preventDefault();let r=E(`#confirm-submit`);r.disabled=!0;let{error:a}=await u.from(`chapter_submissions`).insert({version_id:i.id,chapter_id:t.chapter.id,user_id:n.user.id});if(r.disabled=!1,_(`submit-dialog`),a)return h(`提交失败：${o(a)}`,`error`);await v(),h(`本章已提交`,`success`)}),{renderNotes:H,renderSubmissionState:oe,openSelectionComposer:B,openChapterNoteComposer:V,closeComposer:z,isChapterReviewed:A}}var J=`author-notes`;async function he(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t);return[...new Uint8Array(n)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}function ge(e,t){if(!e||!t)return 0;let n=e.toLocaleLowerCase(`zh-CN`),r=t.toLocaleLowerCase(`zh-CN`),i=0;for(let e=n.indexOf(r);e>=0;e=n.indexOf(r,e+r.length))i+=1;return i}function _e({version:e,bookTitle:t,isEditor:n,onCopyText:r,onQuickChapterNote:i}){let c=E(`#dossier-drawer`);if(!n||!c)return{isOpen:()=>!1,open:()=>{},close:()=>{},toggle:()=>{}};let d={open:!1,loaded:!1,loading:!1,dossiers:[],activeSlug:``,query:``,hitIndex:0,editingNotes:!1};function f(){return e.book?.id||null}function p(){let e=d.dossiers.filter(e=>e.slug!==J),t=d.dossiers.find(e=>e.slug===J)||{slug:J,kind:`extra`,title:`自查备忘`,source_path:`案头在线备忘（不随同步覆盖）`,content:``,sort_order:99,isVirtual:!0};return[...e,t]}function m(){let e=p();return e.find(e=>e.slug===d.activeSlug)||e[0]||null}function g(e){let t=[...c.querySelectorAll(`#dossier-body mark`)],n=E(`#dossier-hit-count`),r=E(`#dossier-hit-prev`),i=E(`#dossier-hit-next`);if(!t.length){n&&(n.textContent=d.query?`本页无匹配`:``),r&&(r.disabled=!0),i&&(i.disabled=!0);return}let a=O(e,0,t.length-1);d.hitIndex=a,t.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===a)),t[a].scrollIntoView({block:`center`,behavior:`smooth`}),n&&(n.textContent=`${a+1}/${t.length}`),r&&(r.disabled=t.length<=1),i&&(i.disabled=t.length<=1)}function _(){let e=E(`#dossier-tabs`);if(!e)return;let t=p();t.some(e=>e.slug===d.activeSlug)||(d.activeSlug=t[0]?.slug||J),e.innerHTML=t.map(e=>{let t=d.query?ge(e.content,d.query):0,n=d.query?`<small class="dossier-tab__hits${t?` has-hits`:``}">${t}</small>`:e.slug===J&&e.content?`<small class="dossier-tab__dot" aria-hidden="true"></small>`:``;return`<button type="button" role="tab" data-dossier-slug="${s(e.slug)}" aria-selected="${e.slug===d.activeSlug}">${s(e.title)}${n}</button>`}).join(``)}function v(){let e=E(`#dossier-body`),n=E(`#dossier-jumps`),i=E(`#dossier-doc-meta`),o=E(`#dossier-hit-nav`);if(!e)return;if(d.loading){n&&(n.hidden=!0),i&&(i.textContent=``),e.innerHTML=`<div class="dossier-empty"><p>正在读取《${s(t)}》设定卷宗…</p></div>`;return}let c=m();if(!c){n&&(n.hidden=!0),e.innerHTML=`<div class="dossier-empty"><p>还没有同步这本书的设定卷宗。</p><p class="dossier-empty__sub">在本地运行 <code>npm run import:dossiers</code> 即可同步人物、伏笔与大纲。</p></div>`;return}let u=c.slug===J;if(o&&(o.hidden=!d.query||u&&d.editingNotes),i&&(i.textContent=u?`仅作者可见 · 随时记录忘掉的伏笔、人名或复盘疏漏，自动云端保存`:c.source_path?`来源：${c.source_path}`:``),u&&(d.editingNotes||!c.content.trim())){n&&(n.hidden=!0),e.innerHTML=`
        <form id="dossier-memo-form" class="dossier-memo-form">
          <textarea id="dossier-memo-input" rows="16" placeholder="记下你复盘时发现的设定疏漏、要补的伏笔、人物年龄/时间线提醒…（支持 Markdown 列表与表格）">${s(c.content||``)}</textarea>
          <p id="dossier-memo-error" class="form-message" role="alert"></p>
          <div class="dossier-memo-actions">
            <span class="hint"><kbd>Ctrl</kbd>+<kbd>↵</kbd> 保存</span>
            <span class="spacer"></span>
            ${c.content.trim()?`<button id="dossier-memo-cancel" class="button button--sm" type="button">取消</button>`:``}
            <button class="button button--accent button--sm" type="submit">保存备忘</button>
          </div>
        </form>`;let t=E(`#dossier-memo-form`),r=E(`#dossier-memo-input`);E(`#dossier-memo-cancel`)?.addEventListener(`click`,()=>{d.editingNotes=!1,v()}),r?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),t?.requestSubmit())}),t?.addEventListener(`submit`,b);return}let f=l(c.content);n&&(f.length>1?(n.hidden=!1,n.innerHTML=f.map(e=>`<button type="button" data-jump-sec="${s(e.id)}">${s(e.label)}</button>`).join(``)):(n.hidden=!0,n.innerHTML=``)),e.innerHTML=`${u?`<div class="dossier-memo-bar">
          <button id="dossier-memo-edit" class="ledger-tool" type="button">编辑备忘</button>
          <button id="dossier-memo-copy" class="ledger-tool ledger-tool--accent" type="button">${y(`copy`)}<span>复制备忘给AI</span></button>
        </div>`:``}<div class="md-doc">${a(c.content,d.query)}</div>`,e.scrollTop=0,u&&(E(`#dossier-memo-edit`)?.addEventListener(`click`,()=>{d.editingNotes=!0,v()}),E(`#dossier-memo-copy`)?.addEventListener(`click`,async()=>{let e=`### 《${t}》作者自查与设定补充备忘\n\n${c.content.trim()}`,n=await r?.(e);h(n?`已复制设定备忘，直接发给 AI 即可`:`复制失败`,n?`success`:`error`)})),d.query&&(d.hitIndex=0,requestAnimationFrame(()=>g(0)))}async function b(e){e.preventDefault();let t=f();if(!t)return;let n=e.currentTarget.querySelector(`[type="submit"]`),r=E(`#dossier-memo-error`),i=E(`#dossier-memo-input`)?.value?.trim()||``;if(n.disabled=!0,n.textContent=`保存中…`,r&&(r.textContent=``),!i){let{error:e}=await u.from(`book_dossiers`).delete().eq(`book_id`,t).eq(`slug`,J);if(n.disabled=!1,n.textContent=`保存备忘`,e){r&&(r.textContent=`没能清空：${o(e)}`,r.dataset.kind=`error`);return}d.dossiers=d.dossiers.filter(e=>e.slug!==J),d.editingNotes=!1,_(),v(),h(`备忘已清空`);return}let a=await he(i),{data:s,error:c}=await u.from(`book_dossiers`).upsert({book_id:t,slug:J,kind:`extra`,title:`自查备忘`,source_path:`案头在线备忘`,content:i,content_sha256:a,sort_order:99},{onConflict:`book_id,slug`}).select(`*`).single();if(n.disabled=!1,n.textContent=`保存备忘`,c){r&&(r.textContent=`保存失败：${o(c)}`,r.dataset.kind=`error`);return}d.dossiers=[...d.dossiers.filter(e=>e.slug!==J),s],d.editingNotes=!1,_(),v(),h(`设定备忘已云端保存`,`success`)}async function x(){let e=f();if(!e||d.loading)return;d.loading=!0,v();let{data:t,error:n}=await u.from(`book_dossiers`).select(`id,slug,kind,title,source_path,content,sort_order,updated_at`).eq(`book_id`,e).order(`sort_order`);d.loading=!1,n?(h(`设定卷宗加载失败：${o(n)}`,`error`),d.dossiers=[]):(d.dossiers=t||[],d.loaded=!0),_(),v()}function S(){d.open=!0,c.hidden=!1,E(`#open-dossier`)?.setAttribute(`aria-pressed`,`true`),d.loaded?(_(),v()):x()}function C(){d.open&&(d.open=!1,c.hidden=!0,E(`#open-dossier`)?.setAttribute(`aria-pressed`,`false`))}function w(){d.open?C():S()}E(`#open-dossier`)?.addEventListener(`click`,w),E(`#close-dossier`)?.addEventListener(`click`,C),E(`#dossier-backdrop`)?.addEventListener(`click`,C),E(`#dossier-quick-note`)?.addEventListener(`click`,()=>{C(),i?.()}),E(`#dossier-tabs`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-dossier-slug]`);t&&(d.activeSlug=t.dataset.dossierSlug,d.editingNotes=!1,_(),v())}),E(`#dossier-jumps`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-jump-sec]`);t&&c.querySelector(`#${CSS.escape(t.dataset.jumpSec)}`)?.scrollIntoView({behavior:`smooth`,block:`start`})});let ee=null;return E(`#dossier-search`)?.addEventListener(`input`,e=>{clearTimeout(ee);let t=e.target.value.trim();ee=setTimeout(()=>{d.query=t,d.hitIndex=0,_(),v()},140)}),E(`#dossier-hit-prev`)?.addEventListener(`click`,()=>{let e=c.querySelectorAll(`#dossier-body mark`);e.length&&g((d.hitIndex-1+e.length)%e.length)}),E(`#dossier-hit-next`)?.addEventListener(`click`,()=>{let e=c.querySelectorAll(`#dossier-body mark`);e.length&&g((d.hitIndex+1)%e.length)}),{isOpen:()=>d.open,open:S,close:C,toggle:w}}async function Y({app:a,session:l,member:f,version:y,chapters:w,members:A,availableBooks:j=[],initialChapterNumber:M}){let P=te(),F=y.book?.title||`未命名作品`,I=ne(f.role),L={chapters:w,chapter:w.find(e=>e.number===M)||w[0],blocks:[],members:A,annotations:[],submissions:[],decisions:[],readerLinks:[],readerProgress:[],readerShares:[],selection:null,editId:null,noteScope:`chapter`,noteFilter:`all`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function ae(e){return L.submissions.some(t=>t.chapter_id===e&&t.user_id===l.user.id)}function B(e){let t=d(L.members),n=L.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function V(e){return d(L.members).length>1&&B(e)?`open`:Q?.isChapterReviewed(e)?`done`:`draft`}let H=`zensia-desk-layout-v1`,U=(()=>{try{let e=JSON.parse(localStorage.getItem(H)||`{}`);return{tocOpen:e.tocOpen!==!1,notesOpen:e.notesOpen!==!1}}catch{return{tocOpen:!0,notesOpen:!0}}})(),W=()=>{document.body.dataset.tocOpen=String(U.tocOpen),document.body.dataset.notesOpen=String(U.notesOpen),E(`#toggle-toc`)?.setAttribute(`aria-pressed`,String(U.tocOpen)),E(`#toggle-notes`)?.setAttribute(`aria-pressed`,String(U.notesOpen));try{localStorage.setItem(H,JSON.stringify(U))}catch{}};document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=L.mobilePane,a.innerHTML=le({bookTitle:F,version:y,member:f,members:A,chapters:w,sessionUserId:l.user.id,isEditor:I,multiEditor:d(A).length>1,availableBooks:j}),W();function G(){let e=E(`#desk-menu`);e&&!e.hidden&&(e.hidden=!0,E(`#open-menu`)?.setAttribute(`aria-expanded`,`false`));let t=E(`#book-menu`);t&&!t.hidden&&(t.hidden=!0,E(`#open-books`)?.setAttribute(`aria-expanded`,`false`))}function ce(){let e=E(`#desk-read-progress`),t=E(`#desk-back-top`),n=document.scrollingElement?.scrollTop??window.scrollY;if(t&&(t.hidden=n<480),!e)return;let r=E(`#manuscript`);if(!r)return;let i=r.offsetTop-window.innerHeight*.25,a=Math.max(1,r.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${O((n-i)/a,0,1).toFixed(4)})`}function de(){clearTimeout(L.selectionHideTimer);let e=E(`#desk-selbar`);e&&(e.hidden=!0)}function fe(){clearTimeout(L.selectionHideTimer),L.selectionHideTimer=setTimeout(()=>{let e=E(`#desk-selbar`);e&&(e.hidden=!0),L.selection=null,L.pendingHighlightPatch&&(L.pendingHighlightPatch=!1,J(L.findQuery))},220)}function K(e){L.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function pe(e){let t=e.author_id===l.user.id,n=L.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===L.focusNoteId?`is-focus`:``].join(` `)}function q(){let e=E(`#chapter-list`);if(!e)return;let t=new Map;for(let e of L.annotations.filter(e=>e.author_id===l.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n=d(L.members).length>1?{draft:`未提交`,done:`已提交`,open:`可对照`}:{draft:`未审`,done:`已审`,open:`可对照`},r=``;e.innerHTML=L.chapters.map(e=>{let i=R(e),a=V(e.id),o=t.get(e.id)||0,c=i.part&&i.part!==r?`<li class="chapter-part">${s(i.part)}</li>`:``;return i.part&&(r=i.part),`${c}
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===L.chapter.id?`page`:`false`}">
          <span class="chapter-number">${i.short.startsWith(`楔子`)?s(i.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${s(i.name||i.label)}</strong><small>${N(e.han_count)} 字${o?` · ${o} 注`:``}</small></span>
          <i class="st" data-state="${a}" title="${n[a]}" aria-label="${n[a]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function J(e=``,{force:t=!1}={}){let n=E(`#manuscript`);if(!n)return;if(!t&&C(n)){L.pendingHighlightPatch=!0;return}L.pendingHighlightPatch=!1;let r=L.annotations.filter(e=>e.chapter_id===L.chapter.id),a=0;for(let t of L.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let o,s=!1;if(e)o=i(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),a+=(o.match(/class="find-hit"/g)||[]).length;else{let e=re(t,r,pe);o=e.html,s=e.matchedCount>0}n.innerHTML!==o&&(n.innerHTML=o),n.dataset.noted=String(s)}let o=E(`#find-bar`);o&&(o.hidden=!e,e&&(E(`#find-bar-text`).textContent=`“${e}”`,E(`#find-count`).textContent=a?`${Math.min(L.findIndex+1,a)}/${a}`:`本章无匹配`,E(`#find-prev`).disabled=a<=1,E(`#find-next`).disabled=a<=1))}function he(){let e=E(`#manuscript`);if(!e)return;L.blocks=r(L.chapter.content);let t=0;e.innerHTML=L.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;e.type===`paragraph`&&(t+=1);let r=e.type===`paragraph`?` data-block-num="P${t}"`:``;return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"${r}></${n}>`}).join(``),J(L.findQuery,{force:!0})}function ge(){let e=R(L.chapter),t=e.name?e.label:e.part,n=E(`#chapter-kicker`);n&&(n.textContent=t,n.hidden=!t),E(`#chapter-title`).textContent=e.name||e.label,E(`#chapter-meta`).textContent=`${N(L.chapter.han_count)} 字`;let r=L.chapters.findIndex(e=>e.id===L.chapter.id),i=L.chapters[r-1],a=L.chapters[r+1];E(`#chapter-position`).textContent=`${r+1} / ${L.chapters.length}`,E(`#previous-chapter`).disabled=!i,E(`#next-chapter`).disabled=!a,E(`#previous-chapter-name`).textContent=i?R(i).name||R(i).label:`已是第一章`,E(`#next-chapter-name`).textContent=a?R(a).name||R(a).label:`已是最后一章`,document.title=`${ie(L.chapter)} · 《${F}》`,Q.closeComposer(),he(),Q.renderNotes(),Q.renderSubmissionState(),requestAnimationFrame(ce)}function Y(e){let n=L.chapters.find(t=>t.number===e);n&&(L.chapter=n,L.findQuery=``,L.findIndex=0,c(y.id,l.user.id,n.number),history.replaceState(null,``,t(window.location.href,{bookSlug:y.book?.slug,chapterNumber:n.number})),q(),ge(),de(),window.scrollTo({top:0,behavior:`auto`}),E(`.paper-column`)?.scrollTo?.({top:0}),K(`text`))}async function ve(){let[e,t,n]=await Promise.all([u.from(`annotations`).select(`*`).eq(`version_id`,y.id).order(`created_at`),u.from(`chapter_submissions`).select(`*`).eq(`version_id`,y.id),u.from(`annotation_decisions`).select(`*`).eq(`version_id`,y.id)]);if(e.error)return h(`同步失败：${o(e.error)}`,`error`);L.annotations=e.data||[],L.submissions=t.data||[],L.decisions=n.data||[],q(),J(L.findQuery),Q.renderNotes(),Q.renderSubmissionState(),I&&E(`#invite-reader-dialog`)?.open&&ye()}async function X(e,t=null){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{if(t)return t.focus(),t.select(),document.execCommand(`copy`)}catch{}return!1}function ye(){let e=E(`#reader-board-list`);if(!e)return;let t=ee({links:L.readerLinks,members:L.members,progressRows:L.readerProgress,shares:L.readerShares,annotations:L.annotations,totalChapters:L.chapters.length}),n=t.filter(e=>!e.revoked).length,r=E(`#reader-board-count`);if(r&&(r.textContent=n?`${n} 人`:``),!t.length){e.innerHTML=`<p class="reader-board__empty">发出第一条试读链接后，这里会实时显示每位朋友读到了第几章。</p>`;return}e.innerHTML=t.map(e=>{let t=e.claimed&&!e.revoked&&e.overallPercent>0,n=e.shared?`<button type="button" class="reader-board__notes" data-view-reader-notes="${s(e.userId||``)}">${e.sharedNoteCount?`已发来 ${e.sharedNoteCount} 条笔记`:`已开放笔记`}</button>`:``,r=e.linkId?`<div class="reader-board__actions">
            <button type="button" data-rotate-link="${s(e.linkId)}" title="朋友换了手机或清过缓存时，换一条新链接并保留原有进度">${e.revoked?`重新启用`:`换新链接`}</button>
            ${e.revoked?``:`<button type="button" class="danger" data-revoke-link="${s(e.linkId)}">停用</button>`}
          </div>`:``;return`
        <article class="reader-row" data-state="${e.stateKey}">
          <div class="reader-row__top">
            <span class="reader-row__who">${g(L.members,e.userId||e.linkId||e.name,e.name)}<strong>${s(e.name)}</strong></span>
            ${e.lastActiveLabel?`<small class="reader-row__time">${s(e.lastActiveLabel)}</small>`:``}
          </div>
          <div class="reader-row__meta">
            <span class="reader-row__status">${s(e.statusLabel)}</span>
            ${n}
          </div>
          ${t?`<i class="reader-row__bar" aria-hidden="true"><b style="width:${e.overallPercent}%"></b></i>`:``}
          ${r}
        </article>`}).join(``)}async function Z(){if(!I)return;let[e,t,n,r]=await Promise.all([u.from(`review_reader_links`).select(`id, display_name, user_id, claimed_at, last_opened_at, revoked_at, created_at`).eq(`version_id`,y.id).order(`created_at`,{ascending:!1}),u.from(`review_members`).select(`user_id, display_name, role`).eq(`version_id`,y.id).order(`created_at`),u.from(`reader_progress`).select(`user_id, chapter_number, ratio, visited_chapters, updated_at`).eq(`version_id`,y.id),u.from(`reader_note_shares`).select(`user_id, shared_at`).eq(`version_id`,y.id)]);e.error||(L.readerLinks=e.data||[]),!t.error&&t.data&&(L.members=t.data),n.error||(L.readerProgress=n.data||[]),r.error||(L.readerShares=r.data||[]),ye()}let be=ue({state:L,onCloseMenu:G,onNavigateChapter:Y,onPatchHighlights:J}),Q=me({state:L,session:l,member:f,version:y,bookTitle:F,isChapterSubmitted:ae,canCompareChapter:B,onHideSelbar:de,onDataChanged:ve,onSetMobilePane:K,onEnsureNotesVisible:()=>{U.notesOpen||(U.notesOpen=!0,W())},onHoverNote:e=>{document.querySelectorAll(`#manuscript mark.is-hover`).forEach(e=>e.classList.remove(`is-hover`)),e&&document.querySelectorAll(`#manuscript mark[data-note-id="${CSS.escape(e)}"], #manuscript mark[data-note-ids*="${CSS.escape(e)}"]`).forEach(e=>e.classList.add(`is-hover`))},onCopyText:e=>X(e),onReviewStatusChanged:q,onLocateNote:e=>{let t=L.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==L.chapter.id&&Y(t.number),be.clear(),K(`text`),L.focusNoteId=e.id,J(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(L.focusTimer),L.focusTimer=setTimeout(()=>{L.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}}),xe=_e({version:y,bookTitle:F,isEditor:I,onCopyText:e=>X(e),onQuickChapterNote:()=>Q.openChapterNoteComposer()});function Se(e){L.focusNoteId=e;let t=L.annotations.find(t=>t.id===e);t&&t.chapter_id!==L.chapter.id&&(L.noteScope=`all`),U.notesOpen||(U.notesOpen=!0,W()),window.matchMedia(`(max-width: 63.99rem)`).matches&&K(`notes`),Q.renderNotes(),J(L.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(L.focusTimer),L.focusTimer=setTimeout(()=>{L.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function Ce(){if(document.querySelector(`dialog[open]`))return;let e=E(`#desk-selbar`);if(!e)return;let t=z(E(`#manuscript`));if(t.state!==`ok`)return fe();if(clearTimeout(L.selectionHideTimer),ae(L.chapter.id)){e.dataset.state=`locked`,L.selection=null,k(e,t.rect);return}e.dataset.state=`ok`,L.selection={...t,chapterId:L.chapter.id},k(e,t.rect)}function we(){return{version:y,chapters:L.chapters.map(({content:e,...t})=>t),annotations:L.annotations,submissions:L.submissions,decisions:L.decisions}}E(`#sign-out`).addEventListener(`click`,()=>u.auth.signOut());async function Te(){if(!I)return;let e=E(`#owner-link-status`),t=E(`#revoke-owner-link`),n=E(`#generate-owner-link`);if(!e)return;let{data:r,error:i}=await u.from(`owner_access_links`).select(`id, created_at, last_used_at`).is(`revoked_at`,null).order(`created_at`,{ascending:!1}).limit(1);if(i){e.textContent=`暂时未能读取书签状态。`;return}let a=r?.[0];a?(e.textContent=`当前已启用 1 条免密书签（${a.last_used_at?`最近使用：${m(a.last_used_at)}`:`尚未在其他设备使用过`}）。重新生成会自动作废旧书签。`,t&&(t.hidden=!1),n&&(n.textContent=`换新并作废旧书签`)):(e.textContent=`当前尚未启用免密书签。`,t&&(t.hidden=!0),n&&(n.textContent=`生成免密书签`))}E(`#open-owner-link`)?.addEventListener(`click`,()=>{G();let e=E(`#owner-link-message`);e&&(e.textContent=``,e.dataset.kind=``);let t=E(`#owner-link-result`);t&&(t.hidden=!0),p(`owner-link-dialog`),Te()}),E(`#generate-owner-link`)?.addEventListener(`click`,async e=>{let t=e.currentTarget,n=E(`#owner-link-message`);t.disabled=!0,t.textContent=`生成中…`,n&&(n.textContent=``,n.dataset.kind=``);let{data:r,error:i}=await u.rpc(`owner_rotate_access_link`,{p_label:`作者专属免密书签`});if(t.disabled=!1,i||!r?.token){n&&(n.textContent=`生成失败：${o(i)}`,n.dataset.kind=`error`),await Te();return}let a=T(window.location.href,{token:r.token}),s=E(`#owner-link-result`),c=E(`#owner-link-url`);c&&(c.value=a),s&&(s.hidden=!1);let l=await X(a,c);h(l?`已复制专属免密书签，存进收藏夹即可免密进入`:`已生成免密书签，请点击复制`,l?`success`:``),await Te()}),E(`#copy-owner-link`)?.addEventListener(`click`,async()=>{let e=E(`#owner-link-url`);if(!e?.value)return;let t=await X(e.value,e);h(t?`专属免密书签已复制`:`请手动全选复制`,t?`success`:``)}),E(`#revoke-owner-link`)?.addEventListener(`click`,async e=>{let t=e.currentTarget;t.disabled=!0;let{error:n}=await u.rpc(`owner_revoke_access_links`);if(t.disabled=!1,n){h(`停用失败：${o(n)}`,`error`);return}let r=E(`#owner-link-result`);r&&(r.hidden=!0),h(`已停用全部免密书签`),await Te()});function Ee({name:e,token:t,tip:n=`已生成专属链接`}){let r=E(`#invite-link-result`),i=E(`#invite-link-url`),a=E(`#invite-link-who`),o=E(`#invite-link-badge`);if(!r||!i)return``;let s=b(window.location.href,{bookSlug:y.book?.slug||``,token:t});return a&&(a.textContent=`${e} 的试读链接`),o&&(o.textContent=n),i.value=s,r.hidden=!1,s}E(`#invite-reader`)?.addEventListener(`click`,()=>{let e=E(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),ye(),p(`invite-reader-dialog`),Z(),requestAnimationFrame(()=>E(`#invite-link-name`)?.focus())}),E(`#refresh-reader-board`)?.addEventListener(`click`,()=>Z()),E(`#copy-invite-link`)?.addEventListener(`click`,async()=>{let e=E(`#invite-link-url`);if(!e?.value)return;let t=await X(e.value,e);h(t?`试读链接已复制，直接发微信即可`:`请长按或按 Ctrl+C 复制链接`,t?`success`:``)}),E(`#create-link-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget,n=t.querySelector(`button[type="submit"]`),r=E(`#invite-reader-message`),i=new FormData(t).get(`display_name`)?.toString().trim()||`试读朋友`;n.disabled=!0,n.textContent=`生成中…`,r&&(r.textContent=``,r.dataset.kind=``);let{data:a,error:s}=await u.rpc(`owner_create_reader_link`,{p_version_id:y.id,p_display_name:i});if(n.disabled=!1,n.textContent=`生成链接`,s||!a?.token){r&&(r.textContent=`没能生成链接：${o(s)}`,r.dataset.kind=`error`);return}t.reset(),await X(Ee({name:a.display_name||i,token:a.token}),E(`#invite-link-url`))&&h(`已复制 ${a.display_name||i} 的试读链接`,`success`),await Z()}),E(`#reader-board-list`)?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-rotate-link]`);if(t){let e=t.dataset.rotateLink;t.disabled=!0;let{data:n,error:r}=await u.rpc(`owner_rotate_reader_link`,{p_link_id:e});if(t.disabled=!1,r||!n?.token){h(`换新链接失败：${o(r)}`,`error`);return}let i=await X(Ee({name:n.display_name,token:n.token,tip:`已换新链接（原进度保留）`}),E(`#invite-link-url`));h(i?`新链接已复制，发给对方即可接着读`:`已生成新链接，请点击复制`,`success`),await Z();return}let n=e.target.closest(`[data-revoke-link]`);if(n){let e=n.dataset.revokeLink;n.disabled=!0;let{error:t}=await u.rpc(`owner_revoke_reader_link`,{p_link_id:e});if(n.disabled=!1,t){h(`停用失败：${o(t)}`,`error`);return}h(`已停用这条试读链接`),await Z();return}let r=e.target.closest(`[data-view-reader-notes]`);if(r){let e=r.dataset.viewReaderNotes,t=L.annotations.find(t=>t.author_id===e);_(`invite-reader-dialog`),L.noteScope=`all`,document.querySelectorAll(`[data-scope]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.scope===`all`))),Q.renderNotes(),t&&Se(t.id)}}),E(`#invite-reader-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget,n=t.querySelector(`button[type="submit"]`),r=E(`#invite-reader-message`),i=new FormData(t),a=i.get(`email`)?.toString().trim().toLowerCase(),s=i.get(`display_name`)?.toString().trim()||`试读读者`;n.disabled=!0,n.textContent=`发送中…`,r&&(r.textContent=``);let{error:c}=await u.rpc(`owner_invite_reader`,{p_version_id:y.id,p_email:a,p_display_name:s});if(c){n.disabled=!1,n.textContent=`发送邮件邀请`,r&&(r.textContent=`邀请失败：${o(c)}`,r.dataset.kind=`error`);return}let l=new URL(window.location.origin+window.location.pathname);l.search=y.book?.slug?`?mode=read&book=${encodeURIComponent(y.book.slug)}`:`?mode=read`;let{error:d}=await u.auth.signInWithOtp({email:a,options:{emailRedirectTo:l.href}});if(n.disabled=!1,n.textContent=`发送邮件邀请`,d){r&&(r.textContent=`已加进试读名单，但邮件没发出去：${o(d)}`,r.dataset.kind=`error`);return}t.reset(),r&&(r.textContent=`试读邮件已发到 ${a}。`,r.dataset.kind=`success`),await Z()}),document.querySelectorAll(`[data-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.switchBook;G(),!(!t||t===y.book?.slug)&&(x(`editor`,l.user.id,t),window.location.href=n(window.location.href,{bookSlug:t}))})}),E(`#open-books`)?.addEventListener(`click`,()=>{let e=E(`#book-menu`);if(!e)return;let t=e.hidden;G(),e.hidden=!t,E(`#open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),E(`#toggle-toc`)?.addEventListener(`click`,()=>{U.tocOpen=!U.tocOpen,W()}),E(`#toggle-notes`)?.addEventListener(`click`,()=>{U.notesOpen=!U.notesOpen,W()}),E(`#desk-back-top`)?.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),E(`#export-review`).addEventListener(`click`,()=>{G(),oe({...we(),memberName:e(f.display_name,f.role)}),h(`批注已导出`,`success`)}),E(`#export-data`).addEventListener(`click`,()=>{G(),se(we()),h(`备份已下载`,`success`)}),E(`#open-menu`).addEventListener(`click`,()=>{let e=E(`#desk-menu`),t=e.hidden;G(),e.hidden=!t,E(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),E(`#open-settings`).addEventListener(`click`,()=>p(`settings-dialog`)),v(E(`#desk-selbar`)),E(`#manuscript`).addEventListener(`mouseover`,e=>{let t=e.target.closest(`mark[data-note-id]`);document.querySelectorAll(`.note-card[data-hover="true"]`).forEach(e=>e.removeAttribute(`data-hover`)),t&&(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean).forEach(e=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.setAttribute(`data-hover`,`true`)})}),E(`#manuscript`).addEventListener(`mouseleave`,()=>{document.querySelectorAll(`.note-card[data-hover="true"]`).forEach(e=>e.removeAttribute(`data-hover`))}),E(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((L.overlapCursor.get(e)??-1)+1)%n.length;L.overlapCursor.set(e,t),r=n[t]}Se(r)}),E(`#previous-chapter`).addEventListener(`click`,()=>Y(L.chapter.number-1)),E(`#next-chapter`).addEventListener(`click`,()=>Y(L.chapter.number+1)),E(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&Y(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>K(e.dataset.pane))),P.on(document,`click`,e=>{!e.target.closest(`.menu`)&&!e.target.closest(`.book-switch`)&&G()}),P.on(document,`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`){e.preventDefault(),be.open();return}if(e.key===`Escape`){G(),xe.isOpen()&&xe.close();return}e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),Y(L.chapter.number-1)):e.altKey&&e.key===`ArrowRight`?(e.preventDefault(),Y(L.chapter.number+1)):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`[`?(U.tocOpen=!U.tocOpen,W()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`]`?(U.notesOpen=!U.notesOpen,W()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`d`&&I?(e.preventDefault(),xe.toggle()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`n`&&L.selection&&(e.preventDefault(),e.stopPropagation(),setTimeout(()=>Q.openSelectionComposer(),0)))}),P.on(document,`selectionchange`,()=>{clearTimeout(L.selectionTimer),L.selectionTimer=setTimeout(Ce,90)}),P.on(window,`scroll`,()=>{ce();let e=E(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(Ce)},{passive:!0}),P.on(window,`resize`,()=>{ce();let e=E(`#desk-selbar`);e&&!e.hidden&&Ce()}),S(),D(),c(y.id,l.user.id,L.chapter.number),history.replaceState(null,``,t(window.location.href,{bookSlug:y.book?.slug,chapterNumber:L.chapter.number})),q(),ge(),await Promise.all([ve(),Z()]);let De=E(`#sync-state`),$=()=>{clearTimeout(L.refreshTimer),L.refreshTimer=setTimeout(()=>{ve(),I&&E(`#invite-reader-dialog`)?.open&&Z()},180)};return L.channel=u.channel(`review-version-${y.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${y.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${y.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${y.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_progress`,filter:`version_id=eq.${y.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_note_shares`,filter:`version_id=eq.${y.id}`},$).subscribe(e=>{if(!De)return;let t=e===`SUBSCRIBED`;De.hidden=t,De.dataset.status=t?`connected`:`connecting`,De.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),P.addCleanup(()=>{clearTimeout(L.selectionTimer),clearTimeout(L.selectionHideTimer),clearTimeout(L.refreshTimer),clearTimeout(L.focusTimer),L.channel&&=(u.removeChannel(L.channel),null)}),{dispose:()=>P.dispose()}}export{Y as mountDesk};