import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,N as s,O as c,P as l,S as u,T as d,_ as f,a as p,b as m,c as h,d as g,f as _,g as v,h as y,i as b,k as x,l as S,m as ee,n as C,o as te,r as ne,s as re,t as ie,u as ae,v as w,w as T,x as E,y as oe}from"./index-W_kMFyMG.js";import{c as D,d as se,f as ce,i as O,l as k,n as A,o as le,r as ue,s as j,t as M,u as N}from"./annotations-UsjRlmvH.js";function P(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function F(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function de({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》批注汇总`,``,`- 版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${T(i,`owner`)}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 批注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=e.end_block_id&&e.end_block_id!==e.block_id?`${e.block_id}–${e.end_block_id}`:e.block_id;c.push(`## 第${t?.number??`?`}章 · ${t?.title??`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 记录人：${T(e.author_name)}`,`- 段落：${r}`,`- 处理：${n?.disposition??`待定`}`,``,`> ${e.quote.replace(/\n/g,`
> `)}`,``,e.comment,n?.response?`\n作者备注：${n.response}`:``,``)}F(`${a}-批注汇总-${P()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function fe(e){F(`${e.version?.book?.title||`未命名作品`}-批注备份-${P()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var I={必须修:`must`,建议:`suggest`,疑问:`ask`},L=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],pe=[`必须修`,`建议`,`疑问`];function me({bookTitle:e,version:t,member:n,members:r,chapters:i,sessionUserId:a,isEditor:o,multiEditor:s,availableBooks:c=[]}){let d=c.length>1,f=T(n.display_name,n.role),p=o?`作者`:`同看`,h=f===p?f:`${f} · ${p}`,g=d?c.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-switch-book="${l(e.slug)}" class="book-item${e.active?` is-active`:``}">
        <span class="book-item__seal" aria-hidden="true">${l(Array.from(e.title)[0]||`书`)}</span>
        <span class="book-item__info">
          <strong>《${l(e.title)}》</strong>
          <small>${e.hanCount?`${k(e.hanCount)} 字`:``}${e.label?`${e.hanCount?` · `:``}${l(e.label)}`:``}</small>
        </span>
        <span class="book-item__mark">${e.active?v(`check`):``}</span>
      </button>`).join(``):``,_=d?`
      <div class="book-switch stealth-hide">
        <button id="open-books" class="book-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="book-menu" title="切换作品">
          ${m(e)}
          <span class="book-trigger__text">
            <strong>《${l(e)}》</strong>
          </span>
          ${v(`chevronDown`)}
        </button>
        <div id="book-menu" class="book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="book-pop__head">全部作品 · ${c.length} 本</p>
          <div class="book-pop__list">${g}</div>
        </div>
      </div>`:`
      <div class="book-static stealth-hide">
        ${m(e)}
        <strong>《${l(e)}》</strong>
      </div>`;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-left">
          <button id="toggle-toc" class="tool tool--icon d-pane-btn" type="button" aria-pressed="true" title="收起或展开目录（快捷键 [）" aria-label="切换目录栏">${v(`panelLeft`)}</button>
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
            <span id="review-progress">0 / ${i.length}</span>
            <i><b id="review-progress-bar"></b></i>
          </div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>

        <div class="d-actions">
          <button id="desk-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog" title="搜索全文（Ctrl+K）">${v(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          <button id="toggle-tts" class="tool tool--tts" type="button" aria-pressed="false" title="朗读本章">${v(`headphones`)}<span class="tool-label">朗读</span></button>
          ${o?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog">${v(`send`)}<span class="tool-label">邀请试读</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置" title="阅读设置">${v(`type`)}</button>
          <button id="toggle-notes" class="tool tool--icon d-pane-btn d-notes-toggle" type="button" aria-pressed="true" title="收起或展开批注栏（快捷键 ]）" aria-label="切换批注栏">${v(`panelRight`)}<b id="toggle-notes-count" hidden></b></button>
          <div class="menu">
            <button id="open-menu" class="tool tool--avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu" title="账号与导出">${S(r,a,f)}<span class="tool-label">${l(f)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" hidden>
              <p class="menu-pop__head">${l(h)}</p>
              <button id="export-review" type="button" role="menuitem">${v(`download`)}<span>导出批注</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${v(`download`)}<span>导出备份</span><small>.json</small></button>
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
              <small>${i.length} 章 · ${k(t.han_count)} 字</small>
            </div>
            ${t.label?`<p class="version-caption" title="${l(t.label)}">${l(t.label)}</p>`:``}
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend"><span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span>${s?`<span><i class="st" data-state="open"></i>可对照</span>`:``}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${v(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${v(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${v(`right`)}</button>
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
                ${v(`left`)}
                <span class="turn-card__body"><small>上一章</small><strong id="previous-chapter-name"></strong></span>
              </button>
              <span id="chapter-position" class="turn-pos"></span>
              <button id="next-chapter" class="turn-card turn-card--next" type="button">
                <span class="turn-card__body"><small>下一章</small><strong id="next-chapter-name"></strong></span>
                ${v(`right`)}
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
            <span id="blind-badge" class="blind-badge">${v(`lock`)}<span>各自批注</span></span>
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

      <button id="desk-back-top" class="back-top" type="button" aria-label="回到顶部" title="回到顶部" hidden>${v(`up`)}</button>

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${v(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${v(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${v(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${v(`note`)}<span>添加批注</span><kbd>N</kbd></button>
        <button id="selbar-speak" type="button" data-for="any">${v(`headphones`)}<span>从这儿读</span></button>
        <span class="selbar-hint" data-for="locked">本章已锁定</span>
      </div>
    </div>

    ${o?`
    <dialog id="invite-reader-dialog" class="sheet sheet--invite" aria-labelledby="invite-title">
      <section class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请朋友试读</h2><button type="button" class="icon-button" data-close aria-label="关闭">${v(`close`)}</button></header>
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

    <dialog id="note-dialog" class="sheet" aria-labelledby="note-dialog-title">
      <form id="note-form" class="sheet-body">
        <header class="sheet-head"><h2 id="note-dialog-title">添加批注</h2><button type="button" class="icon-button" data-close aria-label="关闭">${v(`close`)}</button></header>
        <blockquote id="selected-quote" class="quote"></blockquote>
        <fieldset class="field field--compact">
          <legend>类型</legend>
          <div class="chips">${L.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
        </fieldset>
        <fieldset class="field field--compact">
          <legend>级别</legend>
          <div class="seg seg--radio">${pe.map(e=>`<label data-severity="${I[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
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
          <label class="find find--big">${v(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p></div>
      </section>
    </dialog>

    ${C()}
    ${u}`}function he({state:e,onCloseMenu:t,onNavigateChapter:n,onPatchHighlights:r}){function i(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=g(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=h(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,r(t,{force:!0}),t&&requestAnimationFrame(()=>i(0))}function s(){e.findQuery=``,e.findIndex=0,r(``,{force:!0})}function c(t){let n=h(`#search-results`);if(!t){n.innerHTML=`<p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p>`;return}let r=t.toLocaleLowerCase(`zh-CN`),i=0,o=e.chapters.flatMap(n=>{let a=n.content.toLocaleLowerCase(`zh-CN`),o=a.indexOf(r),s=n.title.toLocaleLowerCase(`zh-CN`).includes(r);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=a.indexOf(r,e+r.length))c+=1;return i+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),n.innerHTML=o.length?`<p class="search-summary">找到 ${i} 处（共 ${o.length} 章）</p>`+o.map(({chapter:e,isCurrent:n,count:r,snippet:i})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${l(le(e))}${n?`<em class="search-tag">本章</em>`:``}</strong><small>${r} 处</small></span><span class="search-snippet">${a(i,t)}</span></button>`).join(``):`<p class="search-empty">没找到“${l(t)}”，换个词试试。</p>`}function u(n=``){t(),w(`search-dialog`),requestAnimationFrame(()=>{let t=h(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,c(r)),t.focus(),t.select()})}return h(`#open-search`).addEventListener(`click`,u),h(`#dialog-search`).addEventListener(`input`,e=>c(e.target.value.trim())),h(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex-1+t.length)%t.length)}),h(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex+1)%t.length)}),h(`#find-clear`).addEventListener(`click`,s),h(`#search-results`).addEventListener(`click`,t=>{let r=t.target.closest(`[data-result]`);if(!r)return;let i=h(`#dialog-search`).value.trim(),a=Number(r.dataset.result);_(`search-dialog`),a!==e.chapter.number&&n(a),o(i)}),{open:u,clear:s}}function R(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function z(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function B(e){h(`#note-error`).textContent=e,h(`#note-error`).dataset.kind=`error`}function ge({state:e,session:n,member:i,version:a,isChapterSubmitted:c,canCompareChapter:u,onHideSelbar:f,onDataChanged:p,onLocateNote:m,onSetMobilePane:g}){function y(t){return d(i.role)?!r(e.members,t.author_id)||u(t.chapter_id):!1}function b(){let t=h(`#notes-list`);if(!t)return;let i=e.annotations.filter(t=>e.noteScope===`all`||t.chapter_id===e.chapter.id),a=new Map(e.decisions.map(e=>[e.annotation_id,e])),o=e.annotations.filter(t=>t.chapter_id===e.chapter.id).length;h(`#note-count`).textContent=String(o);let s=h(`#mobile-note-count`);s&&(s.hidden=o===0,s.textContent=String(o));let u=h(`#toggle-notes-count`);u&&(u.hidden=o===0,u.textContent=String(o));let d=new Map(e.chapters.map((e,t)=>[e.id,t]));t.innerHTML=(e.noteScope===`all`?[...i].sort((e,t)=>(d.get(e.chapter_id)??0)-(d.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))):[...i].sort((e,t)=>N(e.block_id)-N(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)))).map(t=>{let i=e.chapters.find(e=>e.id===t.chapter_id),o=t.author_id===n.user.id,s=a.get(t.id),u=y(t),d=!r(e.members,t.author_id),f=d?`reader`:I[t.severity]||`ask`,p=d&&M(t),m=p?`仅划线`:t.comment,h=T(t.author_name,d?`reviewer`:`owner`),g=!!(s&&(!u||s.response));return`<article class="note-card" data-note-id="${l(t.id)}" data-own="${o}" data-severity="${f}" ${t.id===e.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${d?`<span class="sev sev--reader">读者笔记</span>`:`<span class="sev sev--${f}">${l(t.severity)}</span><span class="note-cat">${l(t.category)}</span>`}
          ${e.noteScope===`all`&&i?`<span class="note-where">${l(j(i))}</span>`:``}
          <span class="note-who">${S(e.members,t.author_id,h)}${o?`我`:l(h)}</span>
        </header>
        <blockquote class="quote quote--${o?`own`:`peer`}">${l(t.quote)}</blockquote>
        <p class="note-body${p?` note-body--quiet`:``}">${l(m)}</p>
        ${g?`<p class="decision-line" data-disposition="${s.disposition===`采纳`?`accept`:`reject`}">${v(s.disposition===`采纳`?`check`:`close`)}<span>${l(s.disposition)}${s.response?` · ${l(s.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          <button type="button" data-action="locate">看原文</button>
          ${o&&!c(t.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${u?`<span class="spacer"></span><span class="decide" role="group" aria-label="处理意见"><button type="button" data-action="accept" aria-pressed="${s?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${s?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${v(`note`)}<p>${e.noteScope===`chapter`?`这一章还没有批注`:`全书还没有批注`}</p><p class="empty__sub">${e.noteScope===`chapter`&&!c(e.chapter.id)?`选中正文就能记一笔。`:``}</p></div>`}function x(){let i=h(`#submission-state`);if(!i)return;let a=e.submissions.filter(t=>t.chapter_id===e.chapter.id),o=a.some(e=>e.user_id===n.user.id),s=t(e.members),c=s.length<=1,d=u(e.chapter.id),f=h(`#submit-chapter`);f.disabled=o,f.innerHTML=o?`${v(`check`)}<span>本章已提交</span>`:`提交本章`;let p=h(`#submit-help`),m=c?o?``:`点完即锁定本章批注，避免误改。`:o?d?``:`等其他人也提交后就能对照批注。`:`提交后不再改动，大家都提交后开放对照。`;p.textContent=m,p.hidden=!m;let g=h(`#blind-badge`);g.hidden=c,g.innerHTML=d?`${v(`eye`)}<span>可对照</span>`:`${v(`lock`)}<span>各自批注</span>`,g.dataset.open=String(d);let _=e.annotations.filter(t=>t.chapter_id===e.chapter.id&&!r(e.members,t.author_id)).length,y=!c;if(i.hidden=!y&&_===0,i.hidden)i.innerHTML=``;else{let t=s.some(e=>e.user_id===n.user.id)?s:[...s,...e.members.filter(e=>e.user_id===n.user.id)];i.innerHTML=`${y?`<ul class="people">${t.map(t=>{let r=t.user_id===n.user.id,i=a.some(e=>e.user_id===t.user_id),s=i?`已提交`:r?`在看`:o?`还没交`:`未公开`,c=i?`done`:r?`draft`:o?`waiting`:`sealed`,u=T(t.display_name,t.role);return`<li data-state="${c}">${S(e.members,t.user_id,u)}<span class="people__name">${r?`我`:l(u)}</span><span class="people__state">${s}</span></li>`}).join(``)}</ul>`:``}${_?`<p class="reader-note-line">${v(`mark`)}<span>试读笔记 ${_} 条</span></p>`:``}`}let b=new Set(e.submissions.filter(e=>e.user_id===n.user.id).map(e=>e.chapter_id)).size;h(`#review-progress`).textContent=`已提交 ${b}/${e.chapters.length}`;let x=h(`#review-progress-bar`);x&&(x.style.transform=`scaleX(${e.chapters.length?b/e.chapters.length:0})`)}function ee(){e.selection&&(e.editId=null,f(),h(`#note-dialog-title`).textContent=`添加批注`,h(`#selected-quote`).textContent=e.selection.quote,R(`category`,e.lastCategory||`文笔`),R(`severity`,`建议`),h(`#note-comment`).value=``,h(`#note-error`).textContent=``,w(`note-dialog`),requestAnimationFrame(()=>h(`#note-comment`).focus()))}return h(`#selbar-annotate`).addEventListener(`click`,ee),h(`#notes-list`).addEventListener(`click`,async t=>{let r=t.target.closest(`[data-note-id]`);if(!r)return;let i=e.annotations.find(e=>e.id===r.dataset.noteId);if(!i)return;let c=t.target.closest(`[data-action]`);if(!c){t.target.closest(`button, a`)||m(i);return}let l=c.dataset.action;if(l===`locate`)m(i);else if(l===`edit`)e.editId=i.id,e.selection={quote:i.quote,blockId:i.block_id,endBlockId:i.end_block_id||i.block_id,startOffset:i.start_offset,endOffset:i.end_offset,prefix:i.prefix,suffix:i.suffix,chapterId:i.chapter_id},h(`#note-dialog-title`).textContent=`编辑批注`,h(`#selected-quote`).textContent=i.quote,R(`category`,i.category),R(`severity`,i.severity),h(`#note-comment`).value=i.comment,h(`#note-error`).textContent=``,w(`note-dialog`),requestAnimationFrame(()=>h(`#note-comment`).focus());else if(l===`delete`){let{error:e}=await o.from(`annotations`).delete().eq(`id`,i.id);if(e)return E(`删除失败：${s(e)}`,`error`);await p(),E(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await A({base:{versionId:i.version_id,authorId:i.author_id,authorName:i.author_name,category:i.category,severity:i.severity,comment:i.comment},anchor:{chapterId:i.chapter_id,blockId:i.block_id,endBlockId:i.end_block_id||i.block_id,startOffset:i.start_offset,endOffset:i.end_offset,prefix:i.prefix,suffix:i.suffix,quote:i.quote},kind:i.kind||`review`});if(e.error)return E(`恢复失败：${s(e.error)}`,`error`);await p(),E(`已恢复`,`success`)}}})}else if(l===`accept`||l===`reject`){let e=l===`accept`?`采纳`:`不采纳`,{error:t}=await o.from(`annotation_decisions`).upsert({annotation_id:i.id,version_id:a.id,decided_by:n.user.id,disposition:e},{onConflict:`annotation_id`});if(t)return E(`没能保存：${s(t)}`,`error`);await p()}}),document.querySelectorAll(`[data-scope]`).forEach(t=>t.addEventListener(`click`,()=>{e.noteScope=t.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(e=>e.setAttribute(`aria-selected`,String(e===t))),b()})),h(`#note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let r=t.currentTarget.querySelector(`[type='submit']`),o=h(`#note-comment`).value.trim();if(!o)return B(`请填写修改建议或疑问。`);if(!e.selection)return B(`刚才选中的文字位置变了，关掉重选一下就好。`);let c=z(`category`)||`其他`;e.lastCategory=c,r.disabled=!0,r.textContent=`保存中…`;let l=!!e.editId,u=await A({base:{versionId:a.id,authorId:n.user.id,authorName:T(i.display_name,i.role),category:c,severity:z(`severity`)||`建议`,comment:o},anchor:e.selection,kind:`review`,editId:e.editId});if(r.disabled=!1,r.textContent=`保存`,u.error)return B(`保存失败：${s(u.error)}`);_(`note-dialog`),e.selection=null,e.editId=null,window.getSelection()?.removeAllRanges(),await p(),window.matchMedia(`(max-width: 63.99rem)`).matches&&g(`notes`),E(l?`已更新`:`已保存`,`success`)}),h(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&h(`#note-form`).requestSubmit()}),h(`#submit-chapter`).addEventListener(`click`,()=>{let r=e.annotations.filter(t=>t.chapter_id===e.chapter.id&&t.author_id===n.user.id).length;h(`#submit-copy`).textContent=t(e.members).length>1?`你在${j(e.chapter)}留了 ${r} 条批注。提交后就不能再改了，等大家都提交后一起对照。`:`你在${j(e.chapter)}留了 ${r} 条批注，提交后会锁定，避免后续误改。`,w(`submit-dialog`)}),h(`#confirm-submit`).addEventListener(`click`,async t=>{t.preventDefault();let r=h(`#confirm-submit`);r.disabled=!0;let{error:i}=await o.from(`chapter_submissions`).insert({version_id:a.id,chapter_id:e.chapter.id,user_id:n.user.id});if(r.disabled=!1,_(`submit-dialog`),i)return E(`提交失败：${s(i)}`,`error`);await p(),E(`本章已提交`,`success`)}),{renderNotes:b,renderSubmissionState:x}}async function V({app:r,session:u,member:m,version:v,chapters:C,members:O,availableBooks:A=[],initialChapterNumber:le}){let M=ee(),N=v.book?.title||`未命名作品`,P=d(m.role),F={chapters:C,chapter:C.find(e=>e.number===le)||C[0],blocks:[],members:O,annotations:[],submissions:[],decisions:[],readerLinks:[],readerProgress:[],readerShares:[],selection:null,selectionBlockId:null,editId:null,noteScope:`chapter`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function I(e){return F.submissions.some(t=>t.chapter_id===e&&t.user_id===u.user.id)}function L(e){let n=t(F.members),r=F.submissions.filter(t=>t.chapter_id===e);return n.length>0&&n.every(e=>r.some(t=>t.user_id===e.user_id))}function pe(e){return t(F.members).length>1&&L(e)?`open`:I(e)?`done`:`draft`}let R=`zensia-desk-layout-v1`,z=(()=>{try{let e=JSON.parse(localStorage.getItem(R)||`{}`);return{tocOpen:e.tocOpen!==!1,notesOpen:e.notesOpen!==!1}}catch{return{tocOpen:!0,notesOpen:!0}}})(),B=()=>{document.body.dataset.tocOpen=String(z.tocOpen),document.body.dataset.notesOpen=String(z.notesOpen),h(`#toggle-toc`)?.setAttribute(`aria-pressed`,String(z.tocOpen)),h(`#toggle-notes`)?.setAttribute(`aria-pressed`,String(z.notesOpen));try{localStorage.setItem(R,JSON.stringify(z))}catch{}};document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=F.mobilePane,r.innerHTML=me({bookTitle:N,version:v,member:m,members:O,chapters:C,sessionUserId:u.user.id,isEditor:P,multiEditor:t(O).length>1,availableBooks:A}),B();function V(){let e=h(`#desk-menu`);e&&!e.hidden&&(e.hidden=!0,h(`#open-menu`)?.setAttribute(`aria-expanded`,`false`));let t=h(`#book-menu`);t&&!t.hidden&&(t.hidden=!0,h(`#open-books`)?.setAttribute(`aria-expanded`,`false`))}function H(){let e=h(`#desk-read-progress`),t=h(`#desk-back-top`),n=document.scrollingElement?.scrollTop??window.scrollY;if(t&&(t.hidden=n<480),!e)return;let r=h(`#manuscript`);if(!r)return;let i=r.offsetTop-window.innerHeight*.25,a=Math.max(1,r.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${g((n-i)/a,0,1).toFixed(4)})`}function U(){clearTimeout(F.selectionHideTimer);let e=h(`#desk-selbar`);e&&(e.hidden=!0)}function _e(){clearTimeout(F.selectionHideTimer),F.selectionHideTimer=setTimeout(()=>{let e=h(`#desk-selbar`);e&&(e.hidden=!0),F.selection=null,F.pendingHighlightPatch&&(F.pendingHighlightPatch=!1,K(F.findQuery))},220)}function W(e){F.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function ve(e){let t=e.author_id===u.user.id,n=F.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===F.focusNoteId?`is-focus`:``].join(` `)}function G(){let e=h(`#chapter-list`);if(!e)return;let t=new Map;for(let e of F.annotations.filter(e=>e.author_id===u.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n={draft:`未提交`,done:`已提交`,open:`可对照`};e.innerHTML=F.chapters.map(e=>{let r=D(e),i=pe(e.id),a=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===F.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?l(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${l(r.name||r.label)}</strong><small>${k(e.han_count)} 字${a?` · ${a} 注`:``}</small></span>
          <i class="st" data-state="${i}" title="${n[i]}" aria-label="${n[i]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function K(e=``,{force:t=!1}={}){let n=h(`#manuscript`);if(!n)return;if(!t&&y(n)){F.pendingHighlightPatch=!0;return}F.pendingHighlightPatch=!1;let r=F.annotations.filter(e=>e.chapter_id===F.chapter.id),i=0;for(let t of F.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let o,s=!1;if(e)o=a(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),i+=(o.match(/class="find-hit"/g)||[]).length;else{let e=ce(t,r,ve);o=e.html,s=e.matchedCount>0}n.innerHTML!==o&&(n.innerHTML=o),n.dataset.noted=String(s)}let o=h(`#find-bar`);o&&(o.hidden=!e,e&&(h(`#find-bar-text`).textContent=`“${e}”`,h(`#find-count`).textContent=i?`${Math.min(F.findIndex+1,i)}/${i}`:`本章无匹配`,h(`#find-prev`).disabled=i<=1,h(`#find-next`).disabled=i<=1))}function ye(){let e=h(`#manuscript`);e&&(F.blocks=i(F.chapter.content),e.innerHTML=F.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"></${t}>`}).join(``),K(F.findQuery,{force:!0}))}function be(){let e=D(F.chapter),t=Math.max(1,Math.round((F.chapter.han_count||0)/520));h(`#chapter-kicker`).textContent=e.label,h(`#chapter-title`).textContent=e.name||e.label,h(`#chapter-meta`).textContent=`${k(F.chapter.han_count)} 字 · 约 ${t} 分钟`;let n=F.chapters.findIndex(e=>e.id===F.chapter.id),r=F.chapters[n-1],i=F.chapters[n+1];h(`#chapter-position`).textContent=`${n+1} / ${F.chapters.length}`,h(`#previous-chapter`).disabled=!r,h(`#next-chapter`).disabled=!i,h(`#previous-chapter-name`).textContent=r?D(r).name||D(r).label:`已是第一章`,h(`#next-chapter-name`).textContent=i?D(i).name||D(i).label:`已是最后一章`,ne(`${j(F.chapter)} · 《${N}》`),ye(),X.renderNotes(),X.renderSubmissionState(),requestAnimationFrame(H)}let xe=null;function q(e){let t=F.chapters.find(t=>t.number===e);t&&(F.chapter=t,F.findQuery=``,F.findIndex=0,xe?.onChapterChanged(),x(v.id,u.user.id,t.number),history.replaceState(null,``,c(window.location.href,{bookSlug:v.book?.slug,chapterNumber:t.number})),G(),be(),U(),window.scrollTo({top:0,behavior:`auto`}),h(`.paper-column`)?.scrollTo?.({top:0}),W(`text`))}async function Se(){let[e,t,n]=await Promise.all([o.from(`annotations`).select(`*`).eq(`version_id`,v.id).order(`created_at`),o.from(`chapter_submissions`).select(`*`).eq(`version_id`,v.id),o.from(`annotation_decisions`).select(`*`).eq(`version_id`,v.id)]);if(e.error)return E(`同步失败：${s(e.error)}`,`error`);F.annotations=e.data||[],F.submissions=t.data||[],F.decisions=n.data||[],G(),K(F.findQuery),X.renderNotes(),X.renderSubmissionState(),P&&h(`#invite-reader-dialog`)?.open&&we()}async function Ce(e,t=null){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{if(t)return t.focus(),t.select(),document.execCommand(`copy`)}catch{}return!1}function we(){let e=h(`#reader-board-list`);if(!e)return;let t=re({links:F.readerLinks,members:F.members,progressRows:F.readerProgress,shares:F.readerShares,annotations:F.annotations,totalChapters:F.chapters.length}),n=t.filter(e=>!e.revoked).length,r=h(`#reader-board-count`);if(r&&(r.textContent=n?`${n} 人`:``),!t.length){e.innerHTML=`<p class="reader-board__empty">发出第一条试读链接后，这里会实时显示每位朋友读到了第几章。</p>`;return}e.innerHTML=t.map(e=>{let t=e.claimed&&!e.revoked&&e.overallPercent>0,n=e.shared?`<button type="button" class="reader-board__notes" data-view-reader-notes="${l(e.userId||``)}">${e.sharedNoteCount?`已发来 ${e.sharedNoteCount} 条笔记`:`已开放笔记`}</button>`:``,r=e.linkId?`<div class="reader-board__actions">
            <button type="button" data-rotate-link="${l(e.linkId)}" title="朋友换了手机或清过缓存时，换一条新链接并保留原有进度">${e.revoked?`重新启用`:`换新链接`}</button>
            ${e.revoked?``:`<button type="button" class="danger" data-revoke-link="${l(e.linkId)}">停用</button>`}
          </div>`:``;return`
        <article class="reader-row" data-state="${e.stateKey}">
          <div class="reader-row__top">
            <span class="reader-row__who">${S(F.members,e.userId||e.linkId||e.name,e.name)}<strong>${l(e.name)}</strong></span>
            ${e.lastActiveLabel?`<small class="reader-row__time">${l(e.lastActiveLabel)}</small>`:``}
          </div>
          <div class="reader-row__meta">
            <span class="reader-row__status">${l(e.statusLabel)}</span>
            ${n}
          </div>
          ${t?`<i class="reader-row__bar" aria-hidden="true"><b style="width:${e.overallPercent}%"></b></i>`:``}
          ${r}
        </article>`}).join(``)}async function J(){if(!P)return;let[e,t,n,r]=await Promise.all([o.from(`review_reader_links`).select(`id, display_name, user_id, claimed_at, last_opened_at, revoked_at, created_at`).eq(`version_id`,v.id).order(`created_at`,{ascending:!1}),o.from(`review_members`).select(`user_id, display_name, role`).eq(`version_id`,v.id).order(`created_at`),o.from(`reader_progress`).select(`user_id, chapter_number, ratio, visited_chapters, updated_at`).eq(`version_id`,v.id),o.from(`reader_note_shares`).select(`user_id, shared_at`).eq(`version_id`,v.id)]);e.error||(F.readerLinks=e.data||[]),!t.error&&t.data&&(F.members=t.data),n.error||(F.readerProgress=n.data||[]),r.error||(F.readerShares=r.data||[]),we()}let Y=he({state:F,onCloseMenu:V,onNavigateChapter:q,onPatchHighlights:K}),X=ge({state:F,session:u,member:m,version:v,isChapterSubmitted:I,canCompareChapter:L,onHideSelbar:U,onDataChanged:Se,onSetMobilePane:W,onLocateNote:e=>{let t=F.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==F.chapter.id&&q(t.number),Y.clear(),W(`text`),F.focusNoteId=e.id,K(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(F.focusTimer),F.focusTimer=setTimeout(()=>{F.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}});function Te(e){F.focusNoteId=e;let t=F.annotations.find(t=>t.id===e);t&&t.chapter_id!==F.chapter.id&&(F.noteScope=`all`),window.matchMedia(`(max-width: 63.99rem)`).matches&&W(`notes`),X.renderNotes(),K(F.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(F.focusTimer),F.focusTimer=setTimeout(()=>{F.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function Z(){if(document.querySelector(`dialog[open]`))return;let e=h(`#desk-selbar`);if(!e)return;let t=se(h(`#manuscript`));if(t.state!==`ok`)return _e();if(clearTimeout(F.selectionHideTimer),F.selectionBlockId=t.blockId||null,I(F.chapter.id)){e.dataset.state=`locked`,F.selection=null,oe(e,t.rect);return}e.dataset.state=`ok`,F.selection={...t,chapterId:F.chapter.id},oe(e,t.rect)}function Ee(){return{version:v,chapters:F.chapters.map(({content:e,...t})=>t),annotations:F.annotations,submissions:F.submissions,decisions:F.decisions}}h(`#sign-out`).addEventListener(`click`,()=>o.auth.signOut());function De({name:e,token:t,tip:n=`已生成专属链接`}){let r=h(`#invite-link-result`),i=h(`#invite-link-url`),a=h(`#invite-link-who`),o=h(`#invite-link-badge`);if(!r||!i)return``;let s=te(window.location.href,{bookSlug:v.book?.slug||``,token:t});return a&&(a.textContent=`${e} 的试读链接`),o&&(o.textContent=n),i.value=s,r.hidden=!1,s}h(`#invite-reader`)?.addEventListener(`click`,()=>{let e=h(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),we(),w(`invite-reader-dialog`),J(),requestAnimationFrame(()=>h(`#invite-link-name`)?.focus())}),h(`#refresh-reader-board`)?.addEventListener(`click`,()=>J()),h(`#copy-invite-link`)?.addEventListener(`click`,async()=>{let e=h(`#invite-link-url`);if(!e?.value)return;let t=await Ce(e.value,e);E(t?`试读链接已复制，直接发微信即可`:`请长按或按 Ctrl+C 复制链接`,t?`success`:``)}),h(`#create-link-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget,n=t.querySelector(`button[type="submit"]`),r=h(`#invite-reader-message`),i=new FormData(t).get(`display_name`)?.toString().trim()||`试读朋友`;n.disabled=!0,n.textContent=`生成中…`,r&&(r.textContent=``,r.dataset.kind=``);let{data:a,error:c}=await o.rpc(`owner_create_reader_link`,{p_version_id:v.id,p_display_name:i});if(n.disabled=!1,n.textContent=`生成链接`,c||!a?.token){r&&(r.textContent=`没能生成链接：${s(c)}`,r.dataset.kind=`error`);return}t.reset(),await Ce(De({name:a.display_name||i,token:a.token}),h(`#invite-link-url`))&&E(`已复制 ${a.display_name||i} 的试读链接`,`success`),await J()}),h(`#reader-board-list`)?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-rotate-link]`);if(t){let e=t.dataset.rotateLink;t.disabled=!0;let{data:n,error:r}=await o.rpc(`owner_rotate_reader_link`,{p_link_id:e});if(t.disabled=!1,r||!n?.token){E(`换新链接失败：${s(r)}`,`error`);return}let i=await Ce(De({name:n.display_name,token:n.token,tip:`已换新链接（原进度保留）`}),h(`#invite-link-url`));E(i?`新链接已复制，发给对方即可接着读`:`已生成新链接，请点击复制`,`success`),await J();return}let n=e.target.closest(`[data-revoke-link]`);if(n){let e=n.dataset.revokeLink;n.disabled=!0;let{error:t}=await o.rpc(`owner_revoke_reader_link`,{p_link_id:e});if(n.disabled=!1,t){E(`停用失败：${s(t)}`,`error`);return}E(`已停用这条试读链接`),await J();return}let r=e.target.closest(`[data-view-reader-notes]`);if(r){let e=r.dataset.viewReaderNotes,t=F.annotations.find(t=>t.author_id===e);_(`invite-reader-dialog`),F.noteScope=`all`,document.querySelectorAll(`[data-scope]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.scope===`all`))),X.renderNotes(),t&&Te(t.id)}}),h(`#invite-reader-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget,n=t.querySelector(`button[type="submit"]`),r=h(`#invite-reader-message`),i=new FormData(t),a=i.get(`email`)?.toString().trim().toLowerCase(),c=i.get(`display_name`)?.toString().trim()||`试读读者`;n.disabled=!0,n.textContent=`发送中…`,r&&(r.textContent=``);let{error:l}=await o.rpc(`owner_invite_reader`,{p_version_id:v.id,p_email:a,p_display_name:c});if(l){n.disabled=!1,n.textContent=`发送邮件邀请`,r&&(r.textContent=`邀请失败：${s(l)}`,r.dataset.kind=`error`);return}let u=new URL(window.location.origin+window.location.pathname);u.search=v.book?.slug?`?mode=read&book=${encodeURIComponent(v.book.slug)}`:`?mode=read`;let{error:d}=await o.auth.signInWithOtp({email:a,options:{emailRedirectTo:u.href}});if(n.disabled=!1,n.textContent=`发送邮件邀请`,d){r&&(r.textContent=`已加进试读名单，但邮件没发出去：${s(d)}`,r.dataset.kind=`error`);return}t.reset(),r&&(r.textContent=`试读邮件已发到 ${a}。`,r.dataset.kind=`success`),await J()}),document.querySelectorAll(`[data-switch-book]`).forEach(t=>{t.addEventListener(`click`,()=>{let r=t.dataset.switchBook;V(),!(!r||r===v.book?.slug)&&(e(`editor`,u.user.id,r),window.location.href=n(window.location.href,{bookSlug:r}))})}),h(`#open-books`)?.addEventListener(`click`,()=>{let e=h(`#book-menu`);if(!e)return;let t=e.hidden;V(),e.hidden=!t,h(`#open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),h(`#toggle-toc`)?.addEventListener(`click`,()=>{z.tocOpen=!z.tocOpen,B()}),h(`#toggle-notes`)?.addEventListener(`click`,()=>{z.notesOpen=!z.notesOpen,B()}),h(`#desk-back-top`)?.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),h(`#export-review`).addEventListener(`click`,()=>{V(),de({...Ee(),memberName:T(m.display_name,m.role)}),E(`批注已导出`,`success`)}),h(`#export-data`).addEventListener(`click`,()=>{V(),fe(Ee()),E(`备份已下载`,`success`)}),h(`#open-menu`).addEventListener(`click`,()=>{let e=h(`#desk-menu`),t=e.hidden;V(),e.hidden=!t,h(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),h(`#open-settings`).addEventListener(`click`,()=>w(`settings-dialog`)),h(`#desk-boss-toggle`)?.addEventListener(`click`,()=>p()),h(`#desk-stealth-prompt`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=h(`#desk-stealth-input`),n=t?.value.trim()||``;Y.open(n),t&&(t.value=``)}),f(h(`#desk-selbar`)),xe=ue({prefix:`desk-tts`,manuscriptSelector:`#manuscript`,triggerButtonId:`toggle-tts`,getBlocks:()=>F.blocks,getChapterTitle:()=>{let e=D(F.chapter);return e.name?`${e.label}，${e.name}`:e.label},hasNextChapter:()=>{let e=F.chapters.findIndex(e=>e.id===F.chapter.id);return e>=0&&e<F.chapters.length-1},onNextChapter:()=>{let e=F.chapters.findIndex(e=>e.id===F.chapter.id),t=F.chapters[e+1];t&&q(t.number)},scope:M,showToast:E}),h(`#selbar-speak`)?.addEventListener(`click`,()=>{let e=F.selectionBlockId;U(),window.getSelection()?.removeAllRanges(),xe.startFromBlock(e)}),h(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((F.overlapCursor.get(e)??-1)+1)%n.length;F.overlapCursor.set(e,t),r=n[t]}Te(r)}),h(`#previous-chapter`).addEventListener(`click`,()=>q(F.chapter.number-1)),h(`#next-chapter`).addEventListener(`click`,()=>q(F.chapter.number+1)),h(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&q(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>W(e.dataset.pane))),M.on(document,`click`,e=>{!e.target.closest(`.menu`)&&!e.target.closest(`.book-switch`)&&V()}),M.on(document,`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`){e.preventDefault(),Y.open();return}if(e.key===`Escape`){V();return}e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),q(F.chapter.number-1)):e.altKey&&e.key===`ArrowRight`?(e.preventDefault(),q(F.chapter.number+1)):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`[`?(z.tocOpen=!z.tocOpen,B()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`]`?(z.notesOpen=!z.notesOpen,B()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`n`&&F.selection&&(e.preventDefault(),h(`#selbar-annotate`)?.click()))}),M.on(document,`selectionchange`,()=>{clearTimeout(F.selectionTimer),F.selectionTimer=setTimeout(Z,90)}),M.on(window,`scroll`,()=>{H();let e=h(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(Z)},{passive:!0}),M.on(window,`resize`,()=>{H();let e=h(`#desk-selbar`);e&&!e.hidden&&Z()}),ae(),ie(),b(),x(v.id,u.user.id,F.chapter.number),history.replaceState(null,``,c(window.location.href,{bookSlug:v.book?.slug,chapterNumber:F.chapter.number})),G(),be(),await Promise.all([Se(),J()]);let Q=h(`#sync-state`),$=()=>{clearTimeout(F.refreshTimer),F.refreshTimer=setTimeout(()=>{Se(),P&&h(`#invite-reader-dialog`)?.open&&J()},180)};return F.channel=o.channel(`review-version-${v.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${v.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${v.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${v.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_progress`,filter:`version_id=eq.${v.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_note_shares`,filter:`version_id=eq.${v.id}`},$).subscribe(e=>{if(!Q)return;let t=e===`SUBSCRIBED`;Q.hidden=t,Q.dataset.status=t?`connected`:`connecting`,Q.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),M.addCleanup(()=>{clearTimeout(F.selectionTimer),clearTimeout(F.selectionHideTimer),clearTimeout(F.refreshTimer),clearTimeout(F.focusTimer),F.channel&&=(o.removeChannel(F.channel),null)}),{dispose:()=>M.dispose()}}export{V as mountDesk};