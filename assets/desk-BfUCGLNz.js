import{C as e,D as t,E as n,F as r,M as i,N as a,O as o,P as s,S as c,T as l,_ as u,a as d,b as f,c as p,f as m,g as h,h as g,i as _,j as v,l as y,m as b,n as x,o as S,p as ee,r as te,s as C,t as ne,u as w,v as T,w as E,x as D,y as O}from"./index-CyHffJtD.js";import{a as re,c as k,d as ie,i as A,l as j,n as M,o as N,r as ae,s as P,t as F,u as oe}from"./annotations-Dhetr7YB.js";function I(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function L(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function se({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),l=[`# 《${a}》批注汇总`,``,`- 版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${c(i,`owner`)}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 批注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=e.end_block_id&&e.end_block_id!==e.block_id?`${e.block_id}–${e.end_block_id}`:e.block_id;l.push(`## 第${t?.number??`?`}章 · ${t?.title??`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 记录人：${c(e.author_name)}`,`- 段落：${r}`,`- 处理：${n?.disposition??`待定`}`,``,`> ${e.quote.replace(/\n/g,`
> `)}`,``,e.comment,n?.response?`\n作者备注：${n.response}`:``,``)}L(`${a}-批注汇总-${I()}.md`,l.join(`
`),`text/markdown;charset=utf-8`)}function ce(e){L(`${e.version?.book?.title||`未命名作品`}-批注备份-${I()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var R={必须修:`must`,建议:`suggest`,疑问:`ask`},z=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],B=[`必须修`,`建议`,`疑问`];function le({bookTitle:e,version:t,member:n,members:r,chapters:a,sessionUserId:o,isEditor:s,multiEditor:l,availableBooks:u=[]}){let d=u.length>1,p=c(n.display_name,n.role),m=s?`作者`:`同看`,h=p===m?p:`${p} · ${m}`,g=d?u.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-switch-book="${i(e.slug)}" class="book-item${e.active?` is-active`:``}">
        <span class="book-item__seal" aria-hidden="true">${i(Array.from(e.title)[0]||`书`)}</span>
        <span class="book-item__info">
          <strong>《${i(e.title)}》</strong>
          <small>${e.hanCount?`${k(e.hanCount)} 字`:``}${e.label?`${e.hanCount?` · `:``}${i(e.label)}`:``}</small>
        </span>
        <span class="book-item__mark">${e.active?b(`check`):``}</span>
      </button>`).join(``):``,_=d?`
      <div class="book-switch stealth-hide">
        <button id="open-books" class="book-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="book-menu" title="切换作品">
          ${T(e)}
          <span class="book-trigger__text">
            <strong>《${i(e)}》</strong>
          </span>
          ${b(`chevronDown`)}
        </button>
        <div id="book-menu" class="book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="book-pop__head">全部作品 · ${u.length} 本</p>
          <div class="book-pop__list">${g}</div>
        </div>
      </div>`:`
      <div class="book-static stealth-hide">
        ${T(e)}
        <strong>《${i(e)}》</strong>
      </div>`;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-left">
          <button id="toggle-toc" class="tool tool--icon d-pane-btn" type="button" aria-pressed="true" title="收起或展开目录（快捷键 [）" aria-label="切换目录栏">${b(`panelLeft`)}</button>
          <div class="d-brand">
            ${_}
            <div class="stealth-only stealth-brand">
              <span class="stealth-brand__mark" data-stealth-brand-mark aria-hidden="true">AG</span>
              <div><strong data-stealth-brand-name>Antigravity</strong><span data-stealth-brand-sub>workspace · doc-review.md</span></div>
            </div>
          </div>
        </div>

        <div class="d-status">
          <div class="d-progress" title="已提交进度">
            <span id="review-progress">0 / ${a.length}</span>
            <i><b id="review-progress-bar"></b></i>
          </div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>

        <div class="d-actions">
          <button id="desk-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog" title="搜索全文（Ctrl+K）">${b(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          <button id="toggle-tts" class="tool tool--tts" type="button" aria-pressed="false" title="朗读本章">${b(`headphones`)}<span class="tool-label">朗读</span></button>
          ${s?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog">${b(`send`)}<span class="tool-label">邀请试读</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置" title="阅读设置">${b(`type`)}</button>
          <button id="toggle-notes" class="tool tool--icon d-pane-btn d-notes-toggle" type="button" aria-pressed="true" title="收起或展开批注栏（快捷键 ]）" aria-label="切换批注栏">${b(`panelRight`)}<b id="toggle-notes-count" hidden></b></button>
          <div class="menu">
            <button id="open-menu" class="tool tool--avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu" title="账号与导出">${C(r,o,p)}<span class="tool-label">${i(p)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" hidden>
              <p class="menu-pop__head">${i(h)}</p>
              <button id="export-review" type="button" role="menuitem">${b(`download`)}<span>导出批注</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${b(`download`)}<span>导出备份</span><small>.json</small></button>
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
              <small>${a.length} 章 · ${k(t.han_count)} 字</small>
            </div>
            ${t.label?`<p class="version-caption" title="${i(t.label)}">${i(t.label)}</p>`:``}
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend"><span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span>${l?`<span><i class="st" data-state="open"></i>可对照</span>`:``}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${b(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${b(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${b(`right`)}</button>
              <button id="find-clear" class="text-button" type="button">清除</button>
            </div>
          </div>
          <div class="paper">
            <div class="stealth-only--block stealth-turn-head" aria-hidden="true">
              <div class="stealth-user-bubble">请按段落逐句核查这份业务文本的逻辑一致性与表述问题，标注需修改项并输出审阅记录。</div>
              <div class="stealth-agent-meta"><span class="stealth-agent-dot"></span><span data-stealth-agent-badge>Antigravity · Workspace Review</span></div>
            </div>
            <header class="paper-head">
              <p class="paper-kicker"><span id="chapter-kicker"></span><span class="kicker-dot" aria-hidden="true">·</span><span id="chapter-meta"></span></p>
              <h1 id="chapter-title"></h1>
            </header>
            <article id="manuscript" class="manuscript"></article>
            <nav class="chapter-turn" aria-label="章节翻页">
              <button id="previous-chapter" class="turn-card turn-card--prev" type="button">
                ${b(`left`)}
                <span class="turn-card__body"><small>上一章</small><strong id="previous-chapter-name"></strong></span>
              </button>
              <span id="chapter-position" class="turn-pos"></span>
              <button id="next-chapter" class="turn-card turn-card--next" type="button">
                <span class="turn-card__body"><small>下一章</small><strong id="next-chapter-name"></strong></span>
                ${b(`right`)}
              </button>
            </nav>
          </div>
          <form id="desk-stealth-prompt" class="stealth-only stealth-prompt-dock" role="search">
            <input id="desk-stealth-input" data-stealth-prompt-input type="text" autocomplete="off" placeholder="Ask Antigravity to search or inspect…" />
            <button type="submit">Run ↵</button>
          </form>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head">
            <h2>批注 <small id="note-count">0</small></h2>
            <span id="blind-badge" class="blind-badge">${b(`lock`)}<span>各自批注</span></span>
          </div>
          <div id="submission-state" class="submission-state" hidden></div>
          <div class="ledger-tabs" role="tablist" aria-label="批注范围">
            <button type="button" role="tab" data-scope="chapter" aria-selected="true">本章</button>
            <button type="button" role="tab" data-scope="all" aria-selected="false">全书</button>
          </div>
          <div id="notes-list" class="notes-list"></div>
          <div class="ledger-submit">
            <button id="submit-chapter" class="button button--ink button--block" type="button">提交本章</button>
            <p id="submit-help"></p>
          </div>
        </aside>
      </main>

      ${A(`desk-tts`)}

      <button id="desk-back-top" class="back-top" type="button" aria-label="回到顶部" title="回到顶部" hidden>${b(`up`)}</button>

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${b(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${b(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${b(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${b(`note`)}<span>添加批注</span><kbd>N</kbd></button>
        <button id="selbar-speak" type="button" data-for="any">${b(`headphones`)}<span>从这儿读</span></button>
        <span class="selbar-hint" data-for="locked">本章已锁定</span>
      </div>
    </div>

    ${s?`
    <dialog id="invite-reader-dialog" class="sheet sheet--compact" aria-labelledby="invite-title">
      <form id="invite-reader-form" class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请朋友试读</h2><button type="button" class="icon-button" data-close aria-label="关闭">${b(`close`)}</button></header>
        <label class="field">
          <span>对方邮箱</span>
          <input id="invite-reader-email" name="email" type="email" autocomplete="off" required placeholder="name@example.com" />
        </label>
        <p class="field-help">会把《${i(e)}》的试读链接发到对方邮箱。对方只能看正文、划线和记笔记，看不到你的批注。</p>
        <p id="invite-reader-message" class="form-message" role="status"></p>
        <div class="sheet-actions"><span class="spacer"></span><button id="cancel-reader-invite" class="button" type="button" data-close>取消</button><button class="button button--accent" type="submit">发送邀请</button></div>
      </form>
    </dialog>`:``}

    <dialog id="note-dialog" class="sheet" aria-labelledby="note-dialog-title">
      <form id="note-form" class="sheet-body">
        <header class="sheet-head"><h2 id="note-dialog-title">添加批注</h2><button type="button" class="icon-button" data-close aria-label="关闭">${b(`close`)}</button></header>
        <blockquote id="selected-quote" class="quote"></blockquote>
        <fieldset class="field field--compact">
          <legend>类型</legend>
          <div class="chips">${z.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
        </fieldset>
        <fieldset class="field field--compact">
          <legend>级别</legend>
          <div class="seg seg--radio">${B.map(e=>`<label data-severity="${R[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
        </fieldset>
        <label class="field">
          <span>意见</span>
          <textarea id="note-comment" rows="4" required placeholder="写下修改建议或疑问…"></textarea>
        </label>
        <p id="note-error" class="form-message" role="alert"></p>
        <div class="sheet-actions"><span class="hint"><kbd>Ctrl</kbd> + <kbd>Enter</kbd> 保存</span><span class="spacer"></span><button id="cancel-note" class="button" type="button" data-close>取消</button><button class="button button--accent" type="submit">保存</button></div>
      </form>
    </dialog>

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
          <label class="find find--big">${b(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p></div>
      </section>
    </dialog>

    ${x()}
    ${f}`}function ue({state:e,onCloseMenu:t,onNavigateChapter:n,onPatchHighlights:r}){function a(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=y(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=S(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,r(t,{force:!0}),t&&requestAnimationFrame(()=>a(0))}function c(){e.findQuery=``,e.findIndex=0,r(``,{force:!0})}function l(t){let n=S(`#search-results`);if(!t){n.innerHTML=`<p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p>`;return}let r=t.toLocaleLowerCase(`zh-CN`),a=0,o=e.chapters.flatMap(n=>{let i=n.content.toLocaleLowerCase(`zh-CN`),o=i.indexOf(r),s=n.title.toLocaleLowerCase(`zh-CN`).includes(r);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=i.indexOf(r,e+r.length))c+=1;return a+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),n.innerHTML=o.length?`<p class="search-summary">找到 ${a} 处（共 ${o.length} 章）</p>`+o.map(({chapter:e,isCurrent:n,count:r,snippet:a})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${i(re(e))}${n?`<em class="search-tag">本章</em>`:``}</strong><small>${r} 处</small></span><span class="search-snippet">${s(a,t)}</span></button>`).join(``):`<p class="search-empty">没找到“${i(t)}”，换个词试试。</p>`}function u(n=``){t(),h(`search-dialog`),requestAnimationFrame(()=>{let t=S(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,l(r)),t.focus(),t.select()})}return S(`#open-search`).addEventListener(`click`,u),S(`#dialog-search`).addEventListener(`input`,e=>l(e.target.value.trim())),S(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex-1+t.length)%t.length)}),S(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex+1)%t.length)}),S(`#find-clear`).addEventListener(`click`,c),S(`#search-results`).addEventListener(`click`,t=>{let r=t.target.closest(`[data-result]`);if(!r)return;let i=S(`#dialog-search`).value.trim(),a=Number(r.dataset.result);w(`search-dialog`),a!==e.chapter.number&&n(a),o(i)}),{open:u,clear:c}}function V(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function H(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function U(e){S(`#note-error`).textContent=e,S(`#note-error`).dataset.kind=`error`}function de({state:t,session:n,member:a,version:o,isChapterSubmitted:s,canCompareChapter:l,onHideSelbar:u,onDataChanged:d,onLocateNote:f,onSetMobilePane:p}){function m(n){return e(a.role)?!E(t.members,n.author_id)||l(n.chapter_id):!1}function g(){let e=S(`#notes-list`);if(!e)return;let r=t.annotations.filter(e=>t.noteScope===`all`||e.chapter_id===t.chapter.id),a=new Map(t.decisions.map(e=>[e.annotation_id,e])),o=t.annotations.filter(e=>e.chapter_id===t.chapter.id).length;S(`#note-count`).textContent=String(o);let l=S(`#mobile-note-count`);l&&(l.hidden=o===0,l.textContent=String(o));let u=S(`#toggle-notes-count`);u&&(u.hidden=o===0,u.textContent=String(o));let d=new Map(t.chapters.map((e,t)=>[e.id,t]));e.innerHTML=(t.noteScope===`all`?[...r].sort((e,t)=>(d.get(e.chapter_id)??0)-(d.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))):[...r].sort((e,t)=>j(e.block_id)-j(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)))).map(e=>{let r=t.chapters.find(t=>t.id===e.chapter_id),o=e.author_id===n.user.id,l=a.get(e.id),u=m(e),d=!E(t.members,e.author_id),f=d?`reader`:R[e.severity]||`ask`,p=d&&F(e),h=p?`仅划线`:e.comment,g=c(e.author_name,d?`reviewer`:`owner`),_=!!(l&&(!u||l.response));return`<article class="note-card" data-note-id="${i(e.id)}" data-own="${o}" data-severity="${f}" ${e.id===t.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${d?`<span class="sev sev--reader">读者笔记</span>`:`<span class="sev sev--${f}">${i(e.severity)}</span><span class="note-cat">${i(e.category)}</span>`}
          ${t.noteScope===`all`&&r?`<span class="note-where">${i(N(r))}</span>`:``}
          <span class="note-who">${C(t.members,e.author_id,g)}${o?`我`:i(g)}</span>
        </header>
        <blockquote class="quote quote--${o?`own`:`peer`}">${i(e.quote)}</blockquote>
        <p class="note-body${p?` note-body--quiet`:``}">${i(h)}</p>
        ${_?`<p class="decision-line" data-disposition="${l.disposition===`采纳`?`accept`:`reject`}">${b(l.disposition===`采纳`?`check`:`close`)}<span>${i(l.disposition)}${l.response?` · ${i(l.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          <button type="button" data-action="locate">看原文</button>
          ${o&&!s(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${u?`<span class="spacer"></span><span class="decide" role="group" aria-label="处理意见"><button type="button" data-action="accept" aria-pressed="${l?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${l?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${b(`note`)}<p>${t.noteScope===`chapter`?`这一章还没有批注`:`全书还没有批注`}</p><p class="empty__sub">${t.noteScope===`chapter`&&!s(t.chapter.id)?`选中正文就能记一笔。`:``}</p></div>`}function _(){let e=S(`#submission-state`);if(!e)return;let r=t.submissions.filter(e=>e.chapter_id===t.chapter.id),a=r.some(e=>e.user_id===n.user.id),o=D(t.members),s=o.length<=1,u=l(t.chapter.id),d=S(`#submit-chapter`);d.disabled=a,d.innerHTML=a?`${b(`check`)}<span>本章已提交</span>`:`提交本章`;let f=S(`#submit-help`),p=s?a?``:`点完即锁定本章批注，避免误改。`:a?u?``:`等其他人也提交后就能对照批注。`:`提交后不再改动，大家都提交后开放对照。`;f.textContent=p,f.hidden=!p;let m=S(`#blind-badge`);m.hidden=s,m.innerHTML=u?`${b(`eye`)}<span>可对照</span>`:`${b(`lock`)}<span>各自批注</span>`,m.dataset.open=String(u);let h=t.annotations.filter(e=>e.chapter_id===t.chapter.id&&!E(t.members,e.author_id)).length,g=!s;if(e.hidden=!g&&h===0,e.hidden)e.innerHTML=``;else{let s=o.some(e=>e.user_id===n.user.id)?o:[...o,...t.members.filter(e=>e.user_id===n.user.id)];e.innerHTML=`${g?`<ul class="people">${s.map(e=>{let o=e.user_id===n.user.id,s=r.some(t=>t.user_id===e.user_id),l=s?`已提交`:o?`在看`:a?`还没交`:`未公开`,u=s?`done`:o?`draft`:a?`waiting`:`sealed`,d=c(e.display_name,e.role);return`<li data-state="${u}">${C(t.members,e.user_id,d)}<span class="people__name">${o?`我`:i(d)}</span><span class="people__state">${l}</span></li>`}).join(``)}</ul>`:``}${h?`<p class="reader-note-line">${b(`mark`)}<span>试读笔记 ${h} 条</span></p>`:``}`}let _=new Set(t.submissions.filter(e=>e.user_id===n.user.id).map(e=>e.chapter_id)).size;S(`#review-progress`).textContent=`已提交 ${_}/${t.chapters.length}`;let v=S(`#review-progress-bar`);v&&(v.style.transform=`scaleX(${t.chapters.length?_/t.chapters.length:0})`)}function y(){t.selection&&(t.editId=null,u(),S(`#note-dialog-title`).textContent=`添加批注`,S(`#selected-quote`).textContent=t.selection.quote,V(`category`,t.lastCategory||`文笔`),V(`severity`,`建议`),S(`#note-comment`).value=``,S(`#note-error`).textContent=``,h(`note-dialog`),requestAnimationFrame(()=>S(`#note-comment`).focus()))}return S(`#selbar-annotate`).addEventListener(`click`,y),S(`#notes-list`).addEventListener(`click`,async e=>{let i=e.target.closest(`[data-note-id]`);if(!i)return;let a=t.annotations.find(e=>e.id===i.dataset.noteId);if(!a)return;let s=e.target.closest(`[data-action]`);if(!s){e.target.closest(`button, a`)||f(a);return}let c=s.dataset.action;if(c===`locate`)f(a);else if(c===`edit`)t.editId=a.id,t.selection={quote:a.quote,blockId:a.block_id,endBlockId:a.end_block_id||a.block_id,startOffset:a.start_offset,endOffset:a.end_offset,prefix:a.prefix,suffix:a.suffix,chapterId:a.chapter_id},S(`#note-dialog-title`).textContent=`编辑批注`,S(`#selected-quote`).textContent=a.quote,V(`category`,a.category),V(`severity`,a.severity),S(`#note-comment`).value=a.comment,S(`#note-error`).textContent=``,h(`note-dialog`),requestAnimationFrame(()=>S(`#note-comment`).focus());else if(c===`delete`){let{error:e}=await r.from(`annotations`).delete().eq(`id`,a.id);if(e)return O(`删除失败：${v(e)}`,`error`);await d(),O(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await M({base:{versionId:a.version_id,authorId:a.author_id,authorName:a.author_name,category:a.category,severity:a.severity,comment:a.comment},anchor:{chapterId:a.chapter_id,blockId:a.block_id,endBlockId:a.end_block_id||a.block_id,startOffset:a.start_offset,endOffset:a.end_offset,prefix:a.prefix,suffix:a.suffix,quote:a.quote},kind:a.kind||`review`});if(e.error)return O(`恢复失败：${v(e.error)}`,`error`);await d(),O(`已恢复`,`success`)}}})}else if(c===`accept`||c===`reject`){let e=c===`accept`?`采纳`:`不采纳`,{error:t}=await r.from(`annotation_decisions`).upsert({annotation_id:a.id,version_id:o.id,decided_by:n.user.id,disposition:e},{onConflict:`annotation_id`});if(t)return O(`没能保存：${v(t)}`,`error`);await d()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{t.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),g()})),S(`#note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let r=e.currentTarget.querySelector(`[type='submit']`),i=S(`#note-comment`).value.trim();if(!i)return U(`请填写修改建议或疑问。`);if(!t.selection)return U(`刚才选中的文字位置变了，关掉重选一下就好。`);let s=H(`category`)||`其他`;t.lastCategory=s,r.disabled=!0,r.textContent=`保存中…`;let l=!!t.editId,u=await M({base:{versionId:o.id,authorId:n.user.id,authorName:c(a.display_name,a.role),category:s,severity:H(`severity`)||`建议`,comment:i},anchor:t.selection,kind:`review`,editId:t.editId});if(r.disabled=!1,r.textContent=`保存`,u.error)return U(`保存失败：${v(u.error)}`);w(`note-dialog`),t.selection=null,t.editId=null,window.getSelection()?.removeAllRanges(),await d(),window.matchMedia(`(max-width: 63.99rem)`).matches&&p(`notes`),O(l?`已更新`:`已保存`,`success`)}),S(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&S(`#note-form`).requestSubmit()}),S(`#submit-chapter`).addEventListener(`click`,()=>{let e=t.annotations.filter(e=>e.chapter_id===t.chapter.id&&e.author_id===n.user.id).length;S(`#submit-copy`).textContent=D(t.members).length>1?`你在${N(t.chapter)}留了 ${e} 条批注。提交后就不能再改了，等大家都提交后一起对照。`:`你在${N(t.chapter)}留了 ${e} 条批注，提交后会锁定，避免后续误改。`,h(`submit-dialog`)}),S(`#confirm-submit`).addEventListener(`click`,async e=>{e.preventDefault();let i=S(`#confirm-submit`);i.disabled=!0;let{error:a}=await r.from(`chapter_submissions`).insert({version_id:o.id,chapter_id:t.chapter.id,user_id:n.user.id});if(i.disabled=!1,w(`submit-dialog`),a)return O(`提交失败：${v(a)}`,`error`);await d(),O(`本章已提交`,`success`)}),{renderNotes:g,renderSubmissionState:_}}async function W({app:f,session:b,member:x,version:C,chapters:w,members:T,availableBooks:E=[],initialChapterNumber:re}){let A=m(),j=C.book?.title||`未命名作品`,M=e(x.role),F={chapters:w,chapter:w.find(e=>e.number===re)||w[0],blocks:[],members:T,annotations:[],submissions:[],decisions:[],selection:null,selectionBlockId:null,editId:null,noteScope:`chapter`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function I(e){return F.submissions.some(t=>t.chapter_id===e&&t.user_id===b.user.id)}function L(e){let t=D(F.members),n=F.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function R(e){return D(F.members).length>1&&L(e)?`open`:I(e)?`done`:`draft`}let z=`zensia-desk-layout-v1`,B=(()=>{try{let e=JSON.parse(localStorage.getItem(z)||`{}`);return{tocOpen:e.tocOpen!==!1,notesOpen:e.notesOpen!==!1}}catch{return{tocOpen:!0,notesOpen:!0}}})(),V=()=>{document.body.dataset.tocOpen=String(B.tocOpen),document.body.dataset.notesOpen=String(B.notesOpen),S(`#toggle-toc`)?.setAttribute(`aria-pressed`,String(B.tocOpen)),S(`#toggle-notes`)?.setAttribute(`aria-pressed`,String(B.notesOpen));try{localStorage.setItem(z,JSON.stringify(B))}catch{}};document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=F.mobilePane,f.innerHTML=le({bookTitle:j,version:C,member:x,members:T,chapters:w,sessionUserId:b.user.id,isEditor:M,multiEditor:D(T).length>1,availableBooks:E}),V();function H(){let e=S(`#desk-menu`);e&&!e.hidden&&(e.hidden=!0,S(`#open-menu`)?.setAttribute(`aria-expanded`,`false`));let t=S(`#book-menu`);t&&!t.hidden&&(t.hidden=!0,S(`#open-books`)?.setAttribute(`aria-expanded`,`false`))}function U(){let e=S(`#desk-read-progress`),t=S(`#desk-back-top`),n=document.scrollingElement?.scrollTop??window.scrollY;if(t&&(t.hidden=n<480),!e)return;let r=S(`#manuscript`);if(!r)return;let i=r.offsetTop-window.innerHeight*.25,a=Math.max(1,r.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${y((n-i)/a,0,1).toFixed(4)})`}function W(){clearTimeout(F.selectionHideTimer);let e=S(`#desk-selbar`);e&&(e.hidden=!0)}function fe(){clearTimeout(F.selectionHideTimer),F.selectionHideTimer=setTimeout(()=>{let e=S(`#desk-selbar`);e&&(e.hidden=!0),F.selection=null,F.pendingHighlightPatch&&(F.pendingHighlightPatch=!1,q(F.findQuery))},220)}function G(e){F.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function pe(e){let t=e.author_id===b.user.id,n=F.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===F.focusNoteId?`is-focus`:``].join(` `)}function K(){let e=S(`#chapter-list`);if(!e)return;let t=new Map;for(let e of F.annotations.filter(e=>e.author_id===b.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n={draft:`未提交`,done:`已提交`,open:`可对照`};e.innerHTML=F.chapters.map(e=>{let r=P(e),a=R(e.id),o=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===F.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?i(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${i(r.name||r.label)}</strong><small>${k(e.han_count)} 字${o?` · ${o} 注`:``}</small></span>
          <i class="st" data-state="${a}" title="${n[a]}" aria-label="${n[a]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function q(e=``,{force:t=!1}={}){let n=S(`#manuscript`);if(!n)return;if(!t&&ee(n)){F.pendingHighlightPatch=!0;return}F.pendingHighlightPatch=!1;let r=F.annotations.filter(e=>e.chapter_id===F.chapter.id),i=0;for(let t of F.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let a,o=!1;if(e)a=s(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),i+=(a.match(/class="find-hit"/g)||[]).length;else{let e=ie(t,r,pe);a=e.html,o=e.matchedCount>0}n.innerHTML!==a&&(n.innerHTML=a),n.dataset.noted=String(o)}let a=S(`#find-bar`);a&&(a.hidden=!e,e&&(S(`#find-bar-text`).textContent=`“${e}”`,S(`#find-count`).textContent=i?`${Math.min(F.findIndex+1,i)}/${i}`:`本章无匹配`,S(`#find-prev`).disabled=i<=1,S(`#find-next`).disabled=i<=1))}function me(){let e=S(`#manuscript`);e&&(F.blocks=a(F.chapter.content),e.innerHTML=F.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"></${t}>`}).join(``),q(F.findQuery,{force:!0}))}function he(){let e=P(F.chapter),t=Math.max(1,Math.round((F.chapter.han_count||0)/520));S(`#chapter-kicker`).textContent=e.label,S(`#chapter-title`).textContent=e.name||e.label,S(`#chapter-meta`).textContent=`${k(F.chapter.han_count)} 字 · 约 ${t} 分钟`;let n=F.chapters.findIndex(e=>e.id===F.chapter.id),r=F.chapters[n-1],i=F.chapters[n+1];S(`#chapter-position`).textContent=`${n+1} / ${F.chapters.length}`,S(`#previous-chapter`).disabled=!r,S(`#next-chapter`).disabled=!i,S(`#previous-chapter-name`).textContent=r?P(r).name||P(r).label:`已是第一章`,S(`#next-chapter-name`).textContent=i?P(i).name||P(i).label:`已是最后一章`,te(`${N(F.chapter)} · 《${j}》`),me(),Q.renderNotes(),Q.renderSubmissionState(),requestAnimationFrame(U)}let J=null;function Y(e){let r=F.chapters.find(t=>t.number===e);r&&(F.chapter=r,F.findQuery=``,F.findIndex=0,J?.onChapterChanged(),t(C.id,b.user.id,r.number),history.replaceState(null,``,n(window.location.href,{bookSlug:C.book?.slug,chapterNumber:r.number})),K(),he(),W(),window.scrollTo({top:0,behavior:`auto`}),S(`.paper-column`)?.scrollTo?.({top:0}),G(`text`))}async function X(){let[e,t,n]=await Promise.all([r.from(`annotations`).select(`*`).eq(`version_id`,C.id).order(`created_at`),r.from(`chapter_submissions`).select(`*`).eq(`version_id`,C.id),r.from(`annotation_decisions`).select(`*`).eq(`version_id`,C.id)]);if(e.error)return O(`同步失败：${v(e.error)}`,`error`);F.annotations=e.data||[],F.submissions=t.data||[],F.decisions=n.data||[],K(),q(F.findQuery),Q.renderNotes(),Q.renderSubmissionState()}let Z=ue({state:F,onCloseMenu:H,onNavigateChapter:Y,onPatchHighlights:q}),Q=de({state:F,session:b,member:x,version:C,isChapterSubmitted:I,canCompareChapter:L,onHideSelbar:W,onDataChanged:X,onSetMobilePane:G,onLocateNote:e=>{let t=F.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==F.chapter.id&&Y(t.number),Z.clear(),G(`text`),F.focusNoteId=e.id,q(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(F.focusTimer),F.focusTimer=setTimeout(()=>{F.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}});function ge(e){F.focusNoteId=e;let t=F.annotations.find(t=>t.id===e);t&&t.chapter_id!==F.chapter.id&&(F.noteScope=`all`),window.matchMedia(`(max-width: 63.99rem)`).matches&&G(`notes`),Q.renderNotes(),q(F.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(F.focusTimer),F.focusTimer=setTimeout(()=>{F.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function _e(){if(document.querySelector(`dialog[open]`))return;let e=S(`#desk-selbar`);if(!e)return;let t=oe(S(`#manuscript`));if(t.state!==`ok`)return fe();if(clearTimeout(F.selectionHideTimer),F.selectionBlockId=t.blockId||null,I(F.chapter.id)){e.dataset.state=`locked`,F.selection=null,u(e,t.rect);return}e.dataset.state=`ok`,F.selection={...t,chapterId:F.chapter.id},u(e,t.rect)}function ve(){return{version:C,chapters:F.chapters.map(({content:e,...t})=>t),annotations:F.annotations,submissions:F.submissions,decisions:F.decisions}}S(`#sign-out`).addEventListener(`click`,()=>r.auth.signOut()),S(`#invite-reader`)?.addEventListener(`click`,()=>{let e=S(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),h(`invite-reader-dialog`),requestAnimationFrame(()=>S(`#invite-reader-email`)?.focus())}),S(`#invite-reader-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget,n=t.querySelector(`button[type="submit"]`),i=t.querySelector(`#invite-reader-message`),a=new FormData(t).get(`email`)?.toString().trim().toLowerCase();n.disabled=!0,n.textContent=`发送中…`,i.textContent=``;let{error:o}=await r.rpc(`owner_invite_reader`,{p_version_id:C.id,p_email:a});if(o){n.disabled=!1,n.textContent=`发送邀请`,i.textContent=`邀请失败：${v(o)}`,i.dataset.kind=`error`;return}let s=new URL(window.location.origin+window.location.pathname);s.search=C.book?.slug?`?mode=read&book=${encodeURIComponent(C.book.slug)}`:`?mode=read`;let{error:c}=await r.auth.signInWithOtp({email:a,options:{emailRedirectTo:s.href}});if(n.disabled=!1,n.textContent=`发送邀请`,c){i.textContent=`已加进试读名单，但邮件没发出去：${v(c)}`,i.dataset.kind=`error`;return}t.reset(),i.textContent=`试读链接已发到 ${a}，还可以继续填下一位。`,i.dataset.kind=`success`}),document.querySelectorAll(`[data-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.switchBook;H(),!(!t||t===C.book?.slug)&&(o(`editor`,b.user.id,t),window.location.href=l(window.location.href,{bookSlug:t}))})}),S(`#open-books`)?.addEventListener(`click`,()=>{let e=S(`#book-menu`);if(!e)return;let t=e.hidden;H(),e.hidden=!t,S(`#open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),S(`#toggle-toc`)?.addEventListener(`click`,()=>{B.tocOpen=!B.tocOpen,V()}),S(`#toggle-notes`)?.addEventListener(`click`,()=>{B.notesOpen=!B.notesOpen,V()}),S(`#desk-back-top`)?.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),S(`#export-review`).addEventListener(`click`,()=>{H(),se({...ve(),memberName:c(x.display_name,x.role)}),O(`批注已导出`,`success`)}),S(`#export-data`).addEventListener(`click`,()=>{H(),ce(ve()),O(`备份已下载`,`success`)}),S(`#open-menu`).addEventListener(`click`,()=>{let e=S(`#desk-menu`),t=e.hidden;H(),e.hidden=!t,S(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),S(`#open-settings`).addEventListener(`click`,()=>h(`settings-dialog`)),S(`#desk-boss-toggle`)?.addEventListener(`click`,()=>d()),S(`#desk-stealth-prompt`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=S(`#desk-stealth-input`),n=t?.value.trim()||``;Z.open(n),t&&(t.value=``)}),g(S(`#desk-selbar`)),J=ae({prefix:`desk-tts`,manuscriptSelector:`#manuscript`,triggerButtonId:`toggle-tts`,getBlocks:()=>F.blocks,getChapterTitle:()=>{let e=P(F.chapter);return e.name?`${e.label}，${e.name}`:e.label},hasNextChapter:()=>{let e=F.chapters.findIndex(e=>e.id===F.chapter.id);return e>=0&&e<F.chapters.length-1},onNextChapter:()=>{let e=F.chapters.findIndex(e=>e.id===F.chapter.id),t=F.chapters[e+1];t&&Y(t.number)},scope:A,showToast:O}),S(`#selbar-speak`)?.addEventListener(`click`,()=>{let e=F.selectionBlockId;W(),window.getSelection()?.removeAllRanges(),J.startFromBlock(e)}),S(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((F.overlapCursor.get(e)??-1)+1)%n.length;F.overlapCursor.set(e,t),r=n[t]}ge(r)}),S(`#previous-chapter`).addEventListener(`click`,()=>Y(F.chapter.number-1)),S(`#next-chapter`).addEventListener(`click`,()=>Y(F.chapter.number+1)),S(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&Y(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>G(e.dataset.pane))),A.on(document,`click`,e=>{!e.target.closest(`.menu`)&&!e.target.closest(`.book-switch`)&&H()}),A.on(document,`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`){e.preventDefault(),Z.open();return}if(e.key===`Escape`){H();return}e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),Y(F.chapter.number-1)):e.altKey&&e.key===`ArrowRight`?(e.preventDefault(),Y(F.chapter.number+1)):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`[`?(B.tocOpen=!B.tocOpen,V()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`]`?(B.notesOpen=!B.notesOpen,V()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`n`&&F.selection&&(e.preventDefault(),S(`#selbar-annotate`)?.click()))}),A.on(document,`selectionchange`,()=>{clearTimeout(F.selectionTimer),F.selectionTimer=setTimeout(_e,90)}),A.on(window,`scroll`,()=>{U();let e=S(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(_e)},{passive:!0}),A.on(window,`resize`,()=>{U();let e=S(`#desk-selbar`);e&&!e.hidden&&_e()}),p(),ne(),_(),t(C.id,b.user.id,F.chapter.number),history.replaceState(null,``,n(window.location.href,{bookSlug:C.book?.slug,chapterNumber:F.chapter.number})),K(),he(),await X();let $=S(`#sync-state`),ye=()=>{clearTimeout(F.refreshTimer),F.refreshTimer=setTimeout(X,140)};return F.channel=r.channel(`review-version-${C.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${C.id}`},ye).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${C.id}`},ye).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${C.id}`},ye).subscribe(e=>{if(!$)return;let t=e===`SUBSCRIBED`;$.hidden=t,$.dataset.status=t?`connected`:`connecting`,$.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),A.addCleanup(()=>{clearTimeout(F.selectionTimer),clearTimeout(F.selectionHideTimer),clearTimeout(F.refreshTimer),clearTimeout(F.focusTimer),F.channel&&=(r.removeChannel(F.channel),null)}),{dispose:()=>A.dispose()}}export{W as mountDesk};