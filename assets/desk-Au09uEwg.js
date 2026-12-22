import{A as e,C as t,D as n,E as r,M as i,N as a,P as o,S as s,T as c,_ as l,a as u,b as d,c as f,f as p,g as m,h,i as g,j as _,l as v,m as y,n as b,o as x,p as ee,r as te,s as S,t as ne,u as C,v as w,w as re,x as T,y as E}from"./index-CJBtHlyQ.js";import{a as ie,c as D,d as ae,i as O,l as k,n as A,o as j,r as oe,s as M,t as N,u as se}from"./annotations-Dli4gmLL.js";function P(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function F(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function ce({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》审校意见`,``,`- 送审版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${i}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 标注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=e.end_block_id&&e.end_block_id!==e.block_id?`${e.block_id}–${e.end_block_id}`:e.block_id;c.push(`## 第${t?.number??`?`}章 · ${t?.title??`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 审校者：${e.author_name}`,`- 段落：${r}`,`- 处理：${n?.disposition??`待裁`}`,``,`> ${e.quote.replace(/\n/g,`
> `)}`,``,e.comment,n?.response?`\n主编回应：${n.response}`:``,``)}F(`${a}-审校意见-${P()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function le(e){F(`${e.version?.book?.title||`未命名作品`}-审校备份-${P()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var I={必须修:`must`,建议:`suggest`,疑问:`ask`},L=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],R=[`必须修`,`建议`,`疑问`];function ue({bookTitle:e,version:t,member:n,members:r,chapters:i,sessionUserId:a,isEditor:o,multiEditor:s,availableBooks:c=[]}){let l=c.length>1,u=l?c.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-switch-book="${_(e.slug)}" class="book-item${e.active?` is-active`:``}">
        <span class="book-item__seal" aria-hidden="true">${_(Array.from(e.title)[0]||`书`)}</span>
        <span class="book-item__info">
          <strong>《${_(e.title)}》</strong>
          <small>${e.hanCount?`${D(e.hanCount)} 字`:``}${e.label?`${e.hanCount?` · `:``}${_(e.label)}`:``}</small>
        </span>
        <span class="book-item__mark">${e.active?y(`check`):``}</span>
      </button>`).join(``):``,f=l?`
      <div class="book-switch stealth-hide">
        <button id="open-books" class="book-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="book-menu" title="切换作品">
          ${w(e)}
          <span class="book-trigger__text">
            <strong>《${_(e)}》</strong>
          </span>
          ${y(`chevronDown`)}
        </button>
        <div id="book-menu" class="book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="book-pop__head">全部作品 · ${c.length} 本</p>
          <div class="book-pop__list">${u}</div>
        </div>
      </div>`:`
      <div class="book-static stealth-hide">
        ${w(e)}
        <strong>《${_(e)}》</strong>
      </div>`;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-left">
          <button id="toggle-toc" class="tool tool--icon d-pane-btn" type="button" aria-pressed="true" title="收起或展开目录（快捷键 [）" aria-label="切换目录栏">${y(`panelLeft`)}</button>
          <div class="d-brand">
            ${f}
            <div class="stealth-only stealth-brand">
              <span class="stealth-brand__mark" data-stealth-brand-mark aria-hidden="true">AG</span>
              <div><strong data-stealth-brand-name>Antigravity</strong><span data-stealth-brand-sub>workspace · doc-review.md</span></div>
            </div>
          </div>
        </div>

        <div class="d-status">
          <div class="d-progress" title="已提交进度">
            <span id="review-progress">0 / ${i.length}</span>
            <i><b id="review-progress-bar"></b></i>
          </div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>

        <div class="d-actions">
          <button id="desk-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog" title="搜索全文（Ctrl+K）">${y(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          <button id="toggle-tts" class="tool tool--tts" type="button" aria-pressed="false" title="朗读正文（听稿查语感）">${y(`headphones`)}<span class="tool-label">朗读</span></button>
          ${o?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog">${y(`send`)}<span class="tool-label">邀请读者</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置" title="阅读设置">${y(`type`)}</button>
          <button id="toggle-notes" class="tool tool--icon d-pane-btn d-notes-toggle" type="button" aria-pressed="true" title="收起或展开批注栏（快捷键 ]）" aria-label="切换批注栏">${y(`panelRight`)}<b id="toggle-notes-count" hidden></b></button>
          <div class="menu">
            <button id="open-menu" class="tool tool--avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu" title="账号与导出">${S(r,a,n.display_name)}<span class="tool-label">${_(n.display_name)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" hidden>
              <p class="menu-pop__head">${_(n.display_name)} · ${o?`主编`:`审读`}</p>
              <button id="export-review" type="button" role="menuitem">${y(`download`)}<span>导出审校单</span><small>.md</small></button>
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
              <small>${i.length} 篇 · ${D(t.han_count)} 字</small>
            </div>
            ${t.label?`<p class="version-caption" title="${_(t.label)}">${_(t.label)}</p>`:``}
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend"><span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span>${s?`<span><i class="st" data-state="open"></i>可对照</span>`:``}</p>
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
          <form id="desk-stealth-prompt" class="stealth-only stealth-prompt-dock" role="search">
            <input id="desk-stealth-input" data-stealth-prompt-input type="text" autocomplete="off" placeholder="Ask Antigravity to search or inspect…" />
            <button type="submit">Run ↵</button>
          </form>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head">
            <h2>批注 <small id="note-count">0</small></h2>
            <span id="blind-badge" class="blind-badge">${y(`lock`)}<span>盲审中</span></span>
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

      ${O(`desk-tts`)}

      <button id="desk-back-top" class="back-top" type="button" aria-label="回到顶部" title="回到顶部" hidden>${y(`up`)}</button>

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${y(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${y(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${y(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${y(`note`)}<span>添加批注</span><kbd>N</kbd></button>
        <button id="selbar-speak" type="button" data-for="any">${y(`headphones`)}<span>从这朗读</span></button>
        <span class="selbar-hint" data-for="locked">本章已提交</span>
      </div>
    </div>

    ${o?`
    <dialog id="invite-reader-dialog" class="sheet sheet--compact" aria-labelledby="invite-title">
      <form id="invite-reader-form" class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请读者</h2><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
        <label class="field">
          <span>读者邮箱</span>
          <input id="invite-reader-email" name="email" type="email" autocomplete="off" required placeholder="name@example.com" />
        </label>
        <p class="field-help">系统将发送《${_(e)}》专属阅读链接，对方仅可阅读正文并做个人标记。</p>
        <p id="invite-reader-message" class="form-message" role="status"></p>
        <div class="sheet-actions"><span class="spacer"></span><button id="cancel-reader-invite" class="button" type="button" data-close>取消</button><button class="button button--accent" type="submit">发送邀请</button></div>
      </form>
    </dialog>`:``}

    <dialog id="note-dialog" class="sheet" aria-labelledby="note-dialog-title">
      <form id="note-form" class="sheet-body">
        <header class="sheet-head"><h2 id="note-dialog-title">添加批注</h2><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
        <blockquote id="selected-quote" class="quote"></blockquote>
        <fieldset class="field field--compact">
          <legend>类型</legend>
          <div class="chips">${L.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
        </fieldset>
        <fieldset class="field field--compact">
          <legend>级别</legend>
          <div class="seg seg--radio">${R.map(e=>`<label data-severity="${I[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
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
          <label class="find find--big">${y(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p></div>
      </section>
    </dialog>

    ${b()}
    ${d}`}function de({state:e,onCloseMenu:t,onNavigateChapter:n,onPatchHighlights:r}){function i(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=v(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=x(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,r(t,{force:!0}),t&&requestAnimationFrame(()=>i(0))}function s(){e.findQuery=``,e.findIndex=0,r(``,{force:!0})}function c(t){let n=x(`#search-results`);if(!t){n.innerHTML=`<p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p>`;return}let r=t.toLocaleLowerCase(`zh-CN`),i=0,o=e.chapters.flatMap(n=>{let a=n.content.toLocaleLowerCase(`zh-CN`),o=a.indexOf(r),s=n.title.toLocaleLowerCase(`zh-CN`).includes(r);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=a.indexOf(r,e+r.length))c+=1;return i+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),n.innerHTML=o.length?`<p class="search-summary">共找到 ${i} 处（${o.length} 篇）</p>`+o.map(({chapter:e,isCurrent:n,count:r,snippet:i})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${_(ie(e))}${n?`<em class="search-tag">本章</em>`:``}</strong><small>${r} 处</small></span><span class="search-snippet">${a(i,t)}</span></button>`).join(``):`<p class="search-empty">未找到“${_(t)}”，请换个关键词试试。</p>`}function l(n=``){t(),m(`search-dialog`),requestAnimationFrame(()=>{let t=x(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,c(r)),t.focus(),t.select()})}return x(`#open-search`).addEventListener(`click`,l),x(`#dialog-search`).addEventListener(`input`,e=>c(e.target.value.trim())),x(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex-1+t.length)%t.length)}),x(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex+1)%t.length)}),x(`#find-clear`).addEventListener(`click`,s),x(`#search-results`).addEventListener(`click`,t=>{let r=t.target.closest(`[data-result]`);if(!r)return;let i=x(`#dialog-search`).value.trim(),a=Number(r.dataset.result);C(`search-dialog`),a!==e.chapter.number&&n(a),o(i)}),{open:l,clear:s}}function z(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function B(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function V(e){x(`#note-error`).textContent=e,x(`#note-error`).dataset.kind=`error`}function fe({state:n,session:r,member:i,version:a,isChapterSubmitted:c,canCompareChapter:l,onHideSelbar:u,onDataChanged:d,onLocateNote:f,onSetMobilePane:p}){function h(e){return s(i.role)?!t(n.members,e.author_id)||l(e.chapter_id):!1}function g(){let e=x(`#notes-list`);if(!e)return;let i=n.annotations.filter(e=>n.noteScope===`all`||e.chapter_id===n.chapter.id),a=new Map(n.decisions.map(e=>[e.annotation_id,e])),o=n.annotations.filter(e=>e.chapter_id===n.chapter.id).length;x(`#note-count`).textContent=String(o);let s=x(`#mobile-note-count`);s&&(s.hidden=o===0,s.textContent=String(o));let l=x(`#toggle-notes-count`);l&&(l.hidden=o===0,l.textContent=String(o));let u=new Map(n.chapters.map((e,t)=>[e.id,t]));e.innerHTML=(n.noteScope===`all`?[...i].sort((e,t)=>(u.get(e.chapter_id)??0)-(u.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))):[...i].sort((e,t)=>k(e.block_id)-k(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)))).map(e=>{let i=n.chapters.find(t=>t.id===e.chapter_id),o=e.author_id===r.user.id,s=a.get(e.id),l=h(e),u=!t(n.members,e.author_id),d=u?`reader`:I[e.severity]||`ask`,f=u&&N(e),p=f?`仅划线`:e.comment,m=!!(s&&(!l||s.response));return`<article class="note-card" data-note-id="${_(e.id)}" data-own="${o}" data-severity="${d}" ${e.id===n.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${u?`<span class="sev sev--reader">读者标记</span>`:`<span class="sev sev--${d}">${_(e.severity)}</span><span class="note-cat">${_(e.category)}</span>`}
          ${n.noteScope===`all`&&i?`<span class="note-where">${_(j(i))}</span>`:``}
          <span class="note-who">${S(n.members,e.author_id,e.author_name)}${o?`我`:_(e.author_name)}</span>
        </header>
        <blockquote class="quote quote--${o?`own`:`peer`}">${_(e.quote)}</blockquote>
        <p class="note-body${f?` note-body--quiet`:``}">${_(p)}</p>
        ${m?`<p class="decision-line" data-disposition="${s.disposition===`采纳`?`accept`:`reject`}">${y(s.disposition===`采纳`?`check`:`close`)}<span>${_(s.disposition)}${s.response?` · ${_(s.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          <button type="button" data-action="locate">定位</button>
          ${o&&!c(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${l?`<span class="spacer"></span><span class="decide" role="group" aria-label="裁定"><button type="button" data-action="accept" aria-pressed="${s?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${s?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${y(`note`)}<p>${n.noteScope===`chapter`?`本章暂无批注`:`全书暂无批注`}</p><p class="empty__sub">${n.noteScope===`chapter`&&!c(n.chapter.id)?`选中正文即可添加批注。`:``}</p></div>`}function v(){let e=x(`#submission-state`);if(!e)return;let i=n.submissions.filter(e=>e.chapter_id===n.chapter.id),a=i.some(e=>e.user_id===r.user.id),o=T(n.members),s=o.length<=1,c=l(n.chapter.id),u=x(`#submit-chapter`);u.disabled=a,u.innerHTML=a?`${y(`check`)}<span>本章已提交</span>`:`提交本章`;let d=x(`#submit-help`),f=s?a?``:`提交后本章批注锁定。`:a?c?``:`等待其他主编提交后开放对照。`:`提交后不可修改，全员提交后开放对照。`;d.textContent=f,d.hidden=!f;let p=x(`#blind-badge`);p.hidden=s,p.innerHTML=c?`${y(`eye`)}<span>可对照</span>`:`${y(`lock`)}<span>盲审中</span>`,p.dataset.open=String(c);let m=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&!t(n.members,e.author_id)).length,h=!s;if(e.hidden=!h&&m===0,e.hidden)e.innerHTML=``;else{let t=o.some(e=>e.user_id===r.user.id)?o:[...o,...n.members.filter(e=>e.user_id===r.user.id)];e.innerHTML=`${h?`<ul class="people">${t.map(e=>{let t=e.user_id===r.user.id,o=i.some(t=>t.user_id===e.user_id),s=o?`已提交`:t?`审校中`:a?`待提交`:`未公开`;return`<li data-state="${o?`done`:t?`draft`:a?`waiting`:`sealed`}">${S(n.members,e.user_id,e.display_name)}<span class="people__name">${t?`我`:_(e.display_name)}</span><span class="people__state">${s}</span></li>`}).join(``)}</ul>`:``}${m?`<p class="reader-note-line">${y(`mark`)}<span>读者同步标记 ${m} 处</span></p>`:``}`}let g=new Set(n.submissions.filter(e=>e.user_id===r.user.id).map(e=>e.chapter_id)).size;x(`#review-progress`).textContent=`已提交 ${g}/${n.chapters.length}`;let v=x(`#review-progress-bar`);v&&(v.style.transform=`scaleX(${n.chapters.length?g/n.chapters.length:0})`)}function b(){n.selection&&(n.editId=null,u(),x(`#note-dialog-title`).textContent=`添加批注`,x(`#selected-quote`).textContent=n.selection.quote,z(`category`,n.lastCategory||`文笔`),z(`severity`,`建议`),x(`#note-comment`).value=``,x(`#note-error`).textContent=``,m(`note-dialog`),requestAnimationFrame(()=>x(`#note-comment`).focus()))}return x(`#selbar-annotate`).addEventListener(`click`,b),x(`#notes-list`).addEventListener(`click`,async t=>{let i=t.target.closest(`[data-note-id]`);if(!i)return;let s=n.annotations.find(e=>e.id===i.dataset.noteId);if(!s)return;let c=t.target.closest(`[data-action]`);if(!c){t.target.closest(`button, a`)||f(s);return}let l=c.dataset.action;if(l===`locate`)f(s);else if(l===`edit`)n.editId=s.id,n.selection={quote:s.quote,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,chapterId:s.chapter_id},x(`#note-dialog-title`).textContent=`编辑批注`,x(`#selected-quote`).textContent=s.quote,z(`category`,s.category),z(`severity`,s.severity),x(`#note-comment`).value=s.comment,x(`#note-error`).textContent=``,m(`note-dialog`),requestAnimationFrame(()=>x(`#note-comment`).focus());else if(l===`delete`){let{error:t}=await o.from(`annotations`).delete().eq(`id`,s.id);if(t)return E(`删除失败：${e(t)}`,`error`);await d(),E(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await A({base:{versionId:s.version_id,authorId:s.author_id,authorName:s.author_name,category:s.category,severity:s.severity,comment:s.comment},anchor:{chapterId:s.chapter_id,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,quote:s.quote},kind:s.kind||`review`});if(t.error)return E(`恢复失败：${e(t.error)}`,`error`);await d(),E(`已恢复`,`success`)}}})}else if(l===`accept`||l===`reject`){let t=l===`accept`?`采纳`:`不采纳`,{error:n}=await o.from(`annotation_decisions`).upsert({annotation_id:s.id,version_id:a.id,decided_by:r.user.id,disposition:t},{onConflict:`annotation_id`});if(n)return E(`裁定未保存：${e(n)}`,`error`);await d()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{n.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),g()})),x(`#note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let o=t.currentTarget.querySelector(`[type='submit']`),s=x(`#note-comment`).value.trim();if(!s)return V(`请填写修改建议或疑问。`);if(!n.selection)return V(`选中的原文已失效，请关闭后重新选择。`);let c=B(`category`)||`其他`;n.lastCategory=c,o.disabled=!0,o.textContent=`保存中…`;let l=!!n.editId,u=await A({base:{versionId:a.id,authorId:r.user.id,authorName:i.display_name,category:c,severity:B(`severity`)||`建议`,comment:s},anchor:n.selection,kind:`review`,editId:n.editId});if(o.disabled=!1,o.textContent=`保存`,u.error)return V(`保存失败：${e(u.error)}`);C(`note-dialog`),n.selection=null,n.editId=null,window.getSelection()?.removeAllRanges(),await d(),window.matchMedia(`(max-width: 63.99rem)`).matches&&p(`notes`),E(l?`已更新`:`已保存`,`success`)}),x(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&x(`#note-form`).requestSubmit()}),x(`#submit-chapter`).addEventListener(`click`,()=>{let e=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&e.author_id===r.user.id).length;x(`#submit-copy`).textContent=T(n.members).length>1?`你在${j(n.chapter)}共留了 ${e} 条批注。提交后不可修改，待全部主编提交后开放对照。`:`你在${j(n.chapter)}共留了 ${e} 条批注，提交后将锁定不可修改。`,m(`submit-dialog`)}),x(`#confirm-submit`).addEventListener(`click`,async t=>{t.preventDefault();let i=x(`#confirm-submit`);i.disabled=!0;let{error:s}=await o.from(`chapter_submissions`).insert({version_id:a.id,chapter_id:n.chapter.id,user_id:r.user.id});if(i.disabled=!1,C(`submit-dialog`),s)return E(`提交失败：${e(s)}`,`error`);await d(),E(`本章已提交`,`success`)}),{renderNotes:g,renderSubmissionState:v}}async function H({app:t,session:d,member:y,version:b,chapters:S,members:C,availableBooks:w=[],initialChapterNumber:ie}){let O=p(),k=b.book?.title||`未命名作品`,A=s(y.role),N={chapters:S,chapter:S.find(e=>e.number===ie)||S[0],blocks:[],members:C,annotations:[],submissions:[],decisions:[],selection:null,selectionBlockId:null,editId:null,noteScope:`chapter`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function P(e){return N.submissions.some(t=>t.chapter_id===e&&t.user_id===d.user.id)}function F(e){let t=T(N.members),n=N.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function I(e){return T(N.members).length>1&&F(e)?`open`:P(e)?`done`:`draft`}let L=`zensia-desk-layout-v1`,R=(()=>{try{let e=JSON.parse(localStorage.getItem(L)||`{}`);return{tocOpen:e.tocOpen!==!1,notesOpen:e.notesOpen!==!1}}catch{return{tocOpen:!0,notesOpen:!0}}})(),z=()=>{document.body.dataset.tocOpen=String(R.tocOpen),document.body.dataset.notesOpen=String(R.notesOpen),x(`#toggle-toc`)?.setAttribute(`aria-pressed`,String(R.tocOpen)),x(`#toggle-notes`)?.setAttribute(`aria-pressed`,String(R.notesOpen));try{localStorage.setItem(L,JSON.stringify(R))}catch{}};document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=N.mobilePane,t.innerHTML=ue({bookTitle:k,version:b,member:y,members:C,chapters:S,sessionUserId:d.user.id,isEditor:A,multiEditor:T(C).length>1,availableBooks:w}),z();function B(){let e=x(`#desk-menu`);e&&!e.hidden&&(e.hidden=!0,x(`#open-menu`)?.setAttribute(`aria-expanded`,`false`));let t=x(`#book-menu`);t&&!t.hidden&&(t.hidden=!0,x(`#open-books`)?.setAttribute(`aria-expanded`,`false`))}function V(){let e=x(`#desk-read-progress`),t=x(`#desk-back-top`),n=document.scrollingElement?.scrollTop??window.scrollY;if(t&&(t.hidden=n<480),!e)return;let r=x(`#manuscript`);if(!r)return;let i=r.offsetTop-window.innerHeight*.25,a=Math.max(1,r.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${v((n-i)/a,0,1).toFixed(4)})`}function H(){clearTimeout(N.selectionHideTimer);let e=x(`#desk-selbar`);e&&(e.hidden=!0)}function pe(){clearTimeout(N.selectionHideTimer),N.selectionHideTimer=setTimeout(()=>{let e=x(`#desk-selbar`);e&&(e.hidden=!0),N.selection=null,N.pendingHighlightPatch&&(N.pendingHighlightPatch=!1,G(N.findQuery))},220)}function U(e){N.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function me(e){let t=e.author_id===d.user.id,n=N.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===N.focusNoteId?`is-focus`:``].join(` `)}function W(){let e=x(`#chapter-list`);if(!e)return;let t=new Map;for(let e of N.annotations.filter(e=>e.author_id===d.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n={draft:`未提交`,done:`已提交`,open:`可对照`};e.innerHTML=N.chapters.map(e=>{let r=M(e),i=I(e.id),a=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===N.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?_(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${_(r.name||r.label)}</strong><small>${D(e.han_count)} 字${a?` · ${a} 注`:``}</small></span>
          <i class="st" data-state="${i}" title="${n[i]}" aria-label="${n[i]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function G(e=``,{force:t=!1}={}){let n=x(`#manuscript`);if(!n)return;if(!t&&ee(n)){N.pendingHighlightPatch=!0;return}N.pendingHighlightPatch=!1;let r=N.annotations.filter(e=>e.chapter_id===N.chapter.id),i=0;for(let t of N.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let o,s=!1;if(e)o=a(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),i+=(o.match(/class="find-hit"/g)||[]).length;else{let e=ae(t,r,me);o=e.html,s=e.matchedCount>0}n.innerHTML!==o&&(n.innerHTML=o),n.dataset.noted=String(s)}let o=x(`#find-bar`);o&&(o.hidden=!e,e&&(x(`#find-bar-text`).textContent=`“${e}”`,x(`#find-count`).textContent=i?`${Math.min(N.findIndex+1,i)}/${i}`:`本章无匹配`,x(`#find-prev`).disabled=i<=1,x(`#find-next`).disabled=i<=1))}function he(){let e=x(`#manuscript`);e&&(N.blocks=i(N.chapter.content),e.innerHTML=N.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"></${t}>`}).join(``),G(N.findQuery,{force:!0}))}function ge(){let e=M(N.chapter),t=Math.max(1,Math.round((N.chapter.han_count||0)/520));x(`#chapter-kicker`).textContent=e.label,x(`#chapter-title`).textContent=e.name||e.label,x(`#chapter-meta`).textContent=`${D(N.chapter.han_count)} 字 · 约 ${t} 分钟`;let n=N.chapters.findIndex(e=>e.id===N.chapter.id),r=N.chapters[n-1],i=N.chapters[n+1];x(`#chapter-position`).textContent=`${n+1} / ${N.chapters.length}`,x(`#previous-chapter`).disabled=!r,x(`#next-chapter`).disabled=!i,x(`#previous-chapter-name`).textContent=r?M(r).name||M(r).label:`已是首章`,x(`#next-chapter-name`).textContent=i?M(i).name||M(i).label:`已是末章`,te(`${j(N.chapter)} · 《${k}》`),he(),X.renderNotes(),X.renderSubmissionState(),requestAnimationFrame(V)}let K=null;function q(e){let t=N.chapters.find(t=>t.number===e);t&&(N.chapter=t,N.findQuery=``,N.findIndex=0,K?.onChapterChanged(),r(b.id,d.user.id,t.number),history.replaceState(null,``,c(window.location.href,{bookSlug:b.book?.slug,chapterNumber:t.number})),W(),ge(),H(),window.scrollTo({top:0,behavior:`auto`}),x(`.paper-column`)?.scrollTo?.({top:0}),U(`text`))}async function J(){let[t,n,r]=await Promise.all([o.from(`annotations`).select(`*`).eq(`version_id`,b.id).order(`created_at`),o.from(`chapter_submissions`).select(`*`).eq(`version_id`,b.id),o.from(`annotation_decisions`).select(`*`).eq(`version_id`,b.id)]);if(t.error)return E(`同步失败：${e(t.error)}`,`error`);N.annotations=t.data||[],N.submissions=n.data||[],N.decisions=r.data||[],W(),G(N.findQuery),X.renderNotes(),X.renderSubmissionState()}let Y=de({state:N,onCloseMenu:B,onNavigateChapter:q,onPatchHighlights:G}),X=fe({state:N,session:d,member:y,version:b,isChapterSubmitted:P,canCompareChapter:F,onHideSelbar:H,onDataChanged:J,onSetMobilePane:U,onLocateNote:e=>{let t=N.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==N.chapter.id&&q(t.number),Y.clear(),U(`text`),N.focusNoteId=e.id,G(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(N.focusTimer),N.focusTimer=setTimeout(()=>{N.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}});function _e(e){N.focusNoteId=e;let t=N.annotations.find(t=>t.id===e);t&&t.chapter_id!==N.chapter.id&&(N.noteScope=`all`),window.matchMedia(`(max-width: 63.99rem)`).matches&&U(`notes`),X.renderNotes(),G(N.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(N.focusTimer),N.focusTimer=setTimeout(()=>{N.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function Z(){if(document.querySelector(`dialog[open]`))return;let e=x(`#desk-selbar`);if(!e)return;let t=se(x(`#manuscript`));if(t.state!==`ok`)return pe();if(clearTimeout(N.selectionHideTimer),N.selectionBlockId=t.blockId||null,P(N.chapter.id)){e.dataset.state=`locked`,N.selection=null,l(e,t.rect);return}e.dataset.state=`ok`,N.selection={...t,chapterId:N.chapter.id},l(e,t.rect)}function ve(){return{version:b,chapters:N.chapters.map(({content:e,...t})=>t),annotations:N.annotations,submissions:N.submissions,decisions:N.decisions}}x(`#sign-out`).addEventListener(`click`,()=>o.auth.signOut()),x(`#invite-reader`)?.addEventListener(`click`,()=>{let e=x(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),m(`invite-reader-dialog`),requestAnimationFrame(()=>x(`#invite-reader-email`)?.focus())}),x(`#invite-reader-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.currentTarget,r=n.querySelector(`button[type="submit"]`),i=n.querySelector(`#invite-reader-message`),a=new FormData(n).get(`email`)?.toString().trim().toLowerCase();r.disabled=!0,r.textContent=`发送中…`,i.textContent=``;let{error:s}=await o.rpc(`owner_invite_reader`,{p_version_id:b.id,p_email:a});if(s){r.disabled=!1,r.textContent=`发送邀请`,i.textContent=`邀请失败：${e(s)}`,i.dataset.kind=`error`;return}let c=new URL(window.location.origin+window.location.pathname);c.search=b.book?.slug?`?mode=read&book=${encodeURIComponent(b.book.slug)}`:`?mode=read`;let{error:l}=await o.auth.signInWithOtp({email:a,options:{emailRedirectTo:c.href}});if(r.disabled=!1,r.textContent=`发送邀请`,l){i.textContent=`已加入名单，但邮件未发出：${e(l)}`,i.dataset.kind=`error`;return}n.reset(),i.textContent=`邀请链接已发送至 ${a}，可继续邀请下一位。`,i.dataset.kind=`success`}),document.querySelectorAll(`[data-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.switchBook;B(),!(!t||t===b.book?.slug)&&(n(`editor`,d.user.id,t),window.location.href=re(window.location.href,{bookSlug:t}))})}),x(`#open-books`)?.addEventListener(`click`,()=>{let e=x(`#book-menu`);if(!e)return;let t=e.hidden;B(),e.hidden=!t,x(`#open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),x(`#toggle-toc`)?.addEventListener(`click`,()=>{R.tocOpen=!R.tocOpen,z()}),x(`#toggle-notes`)?.addEventListener(`click`,()=>{R.notesOpen=!R.notesOpen,z()}),x(`#desk-back-top`)?.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),x(`#export-review`).addEventListener(`click`,()=>{B(),ce({...ve(),memberName:y.display_name}),E(`审校单已下载`,`success`)}),x(`#export-data`).addEventListener(`click`,()=>{B(),le(ve()),E(`备份已下载`,`success`)}),x(`#open-menu`).addEventListener(`click`,()=>{let e=x(`#desk-menu`),t=e.hidden;B(),e.hidden=!t,x(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),x(`#open-settings`).addEventListener(`click`,()=>m(`settings-dialog`)),x(`#desk-boss-toggle`)?.addEventListener(`click`,()=>u()),x(`#desk-stealth-prompt`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=x(`#desk-stealth-input`),n=t?.value.trim()||``;Y.open(n),t&&(t.value=``)}),h(x(`#desk-selbar`)),K=oe({prefix:`desk-tts`,manuscriptSelector:`#manuscript`,triggerButtonId:`toggle-tts`,getBlocks:()=>N.blocks,getChapterTitle:()=>{let e=M(N.chapter);return e.name?`${e.label}，${e.name}`:e.label},hasNextChapter:()=>{let e=N.chapters.findIndex(e=>e.id===N.chapter.id);return e>=0&&e<N.chapters.length-1},onNextChapter:()=>{let e=N.chapters.findIndex(e=>e.id===N.chapter.id),t=N.chapters[e+1];t&&q(t.number)},scope:O,showToast:E}),x(`#selbar-speak`)?.addEventListener(`click`,()=>{let e=N.selectionBlockId;H(),window.getSelection()?.removeAllRanges(),K.startFromBlock(e)}),x(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((N.overlapCursor.get(e)??-1)+1)%n.length;N.overlapCursor.set(e,t),r=n[t]}_e(r)}),x(`#previous-chapter`).addEventListener(`click`,()=>q(N.chapter.number-1)),x(`#next-chapter`).addEventListener(`click`,()=>q(N.chapter.number+1)),x(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&q(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>U(e.dataset.pane))),O.on(document,`click`,e=>{!e.target.closest(`.menu`)&&!e.target.closest(`.book-switch`)&&B()}),O.on(document,`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`){e.preventDefault(),Y.open();return}if(e.key===`Escape`){B();return}e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),q(N.chapter.number-1)):e.altKey&&e.key===`ArrowRight`?(e.preventDefault(),q(N.chapter.number+1)):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`[`?(R.tocOpen=!R.tocOpen,z()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`]`?(R.notesOpen=!R.notesOpen,z()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`n`&&N.selection&&(e.preventDefault(),x(`#selbar-annotate`)?.click()))}),O.on(document,`selectionchange`,()=>{clearTimeout(N.selectionTimer),N.selectionTimer=setTimeout(Z,90)}),O.on(window,`scroll`,()=>{V();let e=x(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(Z)},{passive:!0}),O.on(window,`resize`,()=>{V();let e=x(`#desk-selbar`);e&&!e.hidden&&Z()}),f(),ne(),g(),r(b.id,d.user.id,N.chapter.number),history.replaceState(null,``,c(window.location.href,{bookSlug:b.book?.slug,chapterNumber:N.chapter.number})),W(),ge(),await J();let Q=x(`#sync-state`),$=()=>{clearTimeout(N.refreshTimer),N.refreshTimer=setTimeout(J,140)};return N.channel=o.channel(`review-version-${b.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${b.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${b.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${b.id}`},$).subscribe(e=>{if(!Q)return;let t=e===`SUBSCRIBED`;Q.hidden=t,Q.dataset.status=t?`connected`:`connecting`,Q.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),O.addCleanup(()=>{clearTimeout(N.selectionTimer),clearTimeout(N.selectionHideTimer),clearTimeout(N.refreshTimer),clearTimeout(N.focusTimer),N.channel&&=(o.removeChannel(N.channel),null)}),{dispose:()=>O.dispose()}}export{H as mountDesk};