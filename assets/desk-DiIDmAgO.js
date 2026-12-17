import{A as e,C as t,D as n,E as r,O as i,S as a,_ as o,a as s,b as c,c as l,f as u,g as d,h as f,i as p,k as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,u as C,v as w,x as T,y as E}from"./index-Cp1lPSF9.js";import{a as D,c as ee,i as O,l as te,n as k,o as A,r as j,s as M,t as N}from"./annotations-CXH5wR80.js";function P(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function F(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function I({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》审校意见`,``,`- 送审版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${i}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 标注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=e.end_block_id&&e.end_block_id!==e.block_id?`${e.block_id}–${e.end_block_id}`:e.block_id;c.push(`## 第${t?.number??`?`}章 · ${t?.title??`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 审校者：${e.author_name}`,`- 段落：${r}`,`- 处理：${n?.disposition??`待裁`}`,``,`> ${e.quote.replace(/\n/g,`
> `)}`,``,e.comment,n?.response?`\n主编回应：${n.response}`:``,``)}F(`${a}-审校意见-${P()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function ne(e){F(`${e.version?.book?.title||`未命名作品`}-审校备份-${P()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var L={必须修:`must`,建议:`suggest`,疑问:`ask`},R=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],z=[`必须修`,`建议`,`疑问`];function re({bookTitle:e,version:t,member:r,members:i,chapters:a,sessionUserId:o,isEditor:s,multiEditor:l,availableBooks:u=[]}){let d=u.length>1?`${u.map(e=>`<button type="button" role="menuitem" data-switch-book="${n(e.slug)}"${e.active?` aria-current="true"`:``}>${g(`book`)}<span>${n(e.title)}</span><small>${e.active?`当前`:`切换`}</small></button>`).join(``)}<hr />`:``;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-brand">
          ${w(e)}
          <div class="stealth-hide"><strong>《${n(e)}》</strong><span>${n(t.label||`当前版本`)}</span></div>
          <div class="stealth-only stealth-brand">
            <span class="stealth-brand__mark" data-stealth-brand-mark aria-hidden="true">AG</span>
            <div><strong data-stealth-brand-name>Antigravity</strong><span data-stealth-brand-sub>workspace · doc-review.md</span></div>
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
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog">${g(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          ${s?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog">${g(`send`)}<span class="tool-label">邀请读者</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置">${g(`type`)}</button>
          <div class="menu">
            <button id="open-menu" class="tool" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu">${x(i,o,r.display_name)}<span class="tool-label">${n(r.display_name)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" hidden>
              <p class="menu-pop__head">${n(r.display_name)} · ${s?`主编`:`审读`}</p>
              ${d}
              <button id="export-review" type="button" role="menuitem">${g(`download`)}<span>导出审校单</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${g(`download`)}<span>导出备份</span><small>.json</small></button>
              <hr />
              <button id="sign-out" type="button" role="menuitem" class="menu-danger"><span>退出登录</span></button>
            </div>
          </div>
        </div>
      </header>

      <main class="review-grid">
        <aside class="chapter-index" aria-label="目录">
          <div class="pane-head">
            <h2>目录</h2>
            <small>${a.length} 篇 · ${A(t.han_count)} 字</small>
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend"><span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span>${l?`<span><i class="st" data-state="open"></i>可对照</span>`:``}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${g(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${g(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${g(`right`)}</button>
              <button id="find-clear" class="text-button" type="button">清除</button>
            </div>
          </div>
          <div class="paper">
            <div class="stealth-only--block stealth-turn-head" aria-hidden="true">
              <div class="stealth-user-bubble">请按段落逐句核查这份业务文本的逻辑一致性与表述问题，标注需修改项并输出审阅记录。</div>
              <div class="stealth-agent-meta"><span class="stealth-agent-dot"></span><span data-stealth-agent-badge>Antigravity · Workspace Review</span></div>
            </div>
            <header class="paper-head">
              <p class="paper-kicker"><span id="chapter-kicker"></span><span id="chapter-meta"></span></p>
              <h1 id="chapter-title"></h1>
            </header>
            <article id="manuscript" class="manuscript"></article>
            <nav class="chapter-turn" aria-label="章节翻页">
              <button id="previous-chapter" class="button" type="button">${g(`left`)}<span>上一章</span></button>
              <span id="chapter-position"></span>
              <button id="next-chapter" class="button" type="button"><span>下一章</span>${g(`right`)}</button>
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
            <span id="blind-badge" class="blind-badge">${g(`lock`)}<span>盲审中</span></span>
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

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${g(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${g(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${g(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${g(`note`)}<span>批注</span></button>
        <span class="selbar-hint" data-for="locked">本章已提交，无法新增批注</span>
      </div>
    </div>

    ${s?`
    <dialog id="invite-reader-dialog" class="sheet sheet--compact" aria-labelledby="invite-title">
      <form id="invite-reader-form" class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请读者</h2><button type="button" class="icon-button" data-close aria-label="关闭">${g(`close`)}</button></header>
        <label class="field">
          <span>读者邮箱</span>
          <input id="invite-reader-email" name="email" type="email" autocomplete="off" required placeholder="name@example.com" />
        </label>
        <p class="field-help">系统将发送专属阅读链接，对方仅可阅读正文并做个人标记。</p>
        <p id="invite-reader-message" class="form-message" role="status"></p>
        <div class="sheet-actions"><span class="spacer"></span><button id="cancel-reader-invite" class="button" type="button" data-close>取消</button><button class="button button--accent" type="submit">发送邀请</button></div>
      </form>
    </dialog>`:``}

    <dialog id="note-dialog" class="sheet" aria-labelledby="note-dialog-title">
      <form id="note-form" class="sheet-body">
        <header class="sheet-head"><h2 id="note-dialog-title">添加批注</h2><button type="button" class="icon-button" data-close aria-label="关闭">${g(`close`)}</button></header>
        <blockquote id="selected-quote" class="quote"></blockquote>
        <fieldset class="field field--compact">
          <legend>类型</legend>
          <div class="chips">${R.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
        </fieldset>
        <fieldset class="field field--compact">
          <legend>级别</legend>
          <div class="seg seg--radio">${z.map(e=>`<label data-severity="${L[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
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
          <label class="find find--big">${g(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p></div>
      </section>
    </dialog>

    ${_()}
    ${c}`}function ie({state:e,onCloseMenu:t,onNavigateChapter:r,onPatchHighlights:i}){function a(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=h(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=v(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,i(t,{force:!0}),t&&requestAnimationFrame(()=>a(0))}function s(){e.findQuery=``,e.findIndex=0,i(``,{force:!0})}function c(t){let r=v(`#search-results`);if(!t){r.innerHTML=`<p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p>`;return}let i=t.toLocaleLowerCase(`zh-CN`),a=0,o=e.chapters.flatMap(n=>{let r=n.content.toLocaleLowerCase(`zh-CN`),o=r.indexOf(i),s=n.title.toLocaleLowerCase(`zh-CN`).includes(i);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=r.indexOf(i,e+i.length))c+=1;return a+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),r.innerHTML=o.length?`<p class="search-summary">共找到 ${a} 处（${o.length} 篇）</p>`+o.map(({chapter:e,isCurrent:r,count:i,snippet:a})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${n(j(e))}${r?`<em class="search-tag">本章</em>`:``}</strong><small>${i} 处</small></span><span class="search-snippet">${m(a,t)}</span></button>`).join(``):`<p class="search-empty">未找到“${n(t)}”，请换个关键词试试。</p>`}function l(n=``){t(),d(`search-dialog`),requestAnimationFrame(()=>{let t=v(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,c(r)),t.focus(),t.select()})}return v(`#open-search`).addEventListener(`click`,l),v(`#dialog-search`).addEventListener(`input`,e=>c(e.target.value.trim())),v(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex-1+t.length)%t.length)}),v(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex+1)%t.length)}),v(`#find-clear`).addEventListener(`click`,s),v(`#search-results`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-result]`);if(!n)return;let i=v(`#dialog-search`).value.trim(),a=Number(n.dataset.result);C(`search-dialog`),a!==e.chapter.number&&r(a),o(i)}),{open:l,clear:s}}function B(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function V(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function H(e){v(`#note-error`).textContent=e,v(`#note-error`).dataset.kind=`error`}function ae({state:i,session:o,member:s,version:c,isChapterSubmitted:l,canCompareChapter:u,onHideSelbar:f,onDataChanged:p,onLocateNote:m,onSetMobilePane:h}){function _(e){return a(s.role)?!t(i.members,e.author_id)||u(e.chapter_id):!1}function y(){let e=v(`#notes-list`);if(!e)return;let r=i.annotations.filter(e=>i.noteScope===`all`||e.chapter_id===i.chapter.id),a=new Map(i.decisions.map(e=>[e.annotation_id,e])),s=i.annotations.filter(e=>e.chapter_id===i.chapter.id).length;v(`#note-count`).textContent=String(s);let c=v(`#mobile-note-count`);c&&(c.hidden=s===0,c.textContent=String(s));let u=new Map(i.chapters.map((e,t)=>[e.id,t]));e.innerHTML=(i.noteScope===`all`?[...r].sort((e,t)=>(u.get(e.chapter_id)??0)-(u.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))):[...r].sort((e,t)=>M(e.block_id)-M(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)))).map(e=>{let r=i.chapters.find(t=>t.id===e.chapter_id),s=e.author_id===o.user.id,c=a.get(e.id),u=_(e),d=!t(i.members,e.author_id),f=d?`reader`:L[e.severity]||`ask`,p=d&&N(e),m=p?`仅划线`:e.comment,h=!!(c&&(!u||c.response));return`<article class="note-card" data-note-id="${n(e.id)}" data-own="${s}" data-severity="${f}" ${e.id===i.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${d?`<span class="sev sev--reader">读者标记</span>`:`<span class="sev sev--${f}">${n(e.severity)}</span><span class="note-cat">${n(e.category)}</span>`}
          ${i.noteScope===`all`&&r?`<span class="note-where">${n(O(r))}</span>`:``}
          <span class="note-who">${x(i.members,e.author_id,e.author_name)}${s?`我`:n(e.author_name)}</span>
        </header>
        <blockquote class="quote quote--${s?`own`:`peer`}">${n(e.quote)}</blockquote>
        <p class="note-body${p?` note-body--quiet`:``}">${n(m)}</p>
        ${h?`<p class="decision-line" data-disposition="${c.disposition===`采纳`?`accept`:`reject`}">${g(c.disposition===`采纳`?`check`:`close`)}<span>${n(c.disposition)}${c.response?` · ${n(c.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          <button type="button" data-action="locate">定位</button>
          ${s&&!l(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${u?`<span class="spacer"></span><span class="decide" role="group" aria-label="裁定"><button type="button" data-action="accept" aria-pressed="${c?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${c?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${g(`note`)}<p>${i.noteScope===`chapter`?`本章暂无批注`:`全书暂无批注`}</p><p class="empty__sub">${i.noteScope===`chapter`&&!l(i.chapter.id)?`选中正文即可添加批注。`:``}</p></div>`}function b(){let e=v(`#submission-state`);if(!e)return;let r=i.submissions.filter(e=>e.chapter_id===i.chapter.id),a=r.some(e=>e.user_id===o.user.id),s=T(i.members),c=s.length<=1,l=u(i.chapter.id),d=v(`#submit-chapter`);d.disabled=a,d.innerHTML=a?`${g(`check`)}<span>本章已提交</span>`:`提交本章`;let f=v(`#submit-help`),p=c?a?``:`提交后本章批注锁定。`:a?l?``:`等待其他主编提交后开放对照。`:`提交后不可修改，全员提交后开放对照。`;f.textContent=p,f.hidden=!p;let m=v(`#blind-badge`);m.hidden=c,m.innerHTML=l?`${g(`eye`)}<span>可对照</span>`:`${g(`lock`)}<span>盲审中</span>`,m.dataset.open=String(l);let h=i.annotations.filter(e=>e.chapter_id===i.chapter.id&&!t(i.members,e.author_id)).length,_=!c;if(e.hidden=!_&&h===0,e.hidden)e.innerHTML=``;else{let t=s.some(e=>e.user_id===o.user.id)?s:[...s,...i.members.filter(e=>e.user_id===o.user.id)];e.innerHTML=`${_?`<ul class="people">${t.map(e=>{let t=e.user_id===o.user.id,s=r.some(t=>t.user_id===e.user_id),c=s?`已提交`:t?`审校中`:a?`待提交`:`未公开`;return`<li data-state="${s?`done`:t?`draft`:a?`waiting`:`sealed`}">${x(i.members,e.user_id,e.display_name)}<span class="people__name">${t?`我`:n(e.display_name)}</span><span class="people__state">${c}</span></li>`}).join(``)}</ul>`:``}${h?`<p class="reader-note-line">${g(`mark`)}<span>读者同步标记 ${h} 处</span></p>`:``}`}let y=new Set(i.submissions.filter(e=>e.user_id===o.user.id).map(e=>e.chapter_id)).size;v(`#review-progress`).textContent=`已提交 ${y}/${i.chapters.length}`;let b=v(`#review-progress-bar`);b&&(b.style.transform=`scaleX(${i.chapters.length?y/i.chapters.length:0})`)}function S(){i.selection&&(i.editId=null,f(),v(`#note-dialog-title`).textContent=`添加批注`,v(`#selected-quote`).textContent=i.selection.quote,B(`category`,i.lastCategory||`文笔`),B(`severity`,`建议`),v(`#note-comment`).value=``,v(`#note-error`).textContent=``,d(`note-dialog`),requestAnimationFrame(()=>v(`#note-comment`).focus()))}return v(`#selbar-annotate`).addEventListener(`click`,S),v(`#notes-list`).addEventListener(`click`,async t=>{let n=t.target.closest(`[data-action]`),a=t.target.closest(`[data-note-id]`);if(!n||!a)return;let s=i.annotations.find(e=>e.id===a.dataset.noteId);if(!s)return;let l=n.dataset.action;if(l===`locate`)m(s);else if(l===`edit`)i.editId=s.id,i.selection={quote:s.quote,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,chapterId:s.chapter_id},v(`#note-dialog-title`).textContent=`编辑批注`,v(`#selected-quote`).textContent=s.quote,B(`category`,s.category),B(`severity`,s.severity),v(`#note-comment`).value=s.comment,v(`#note-error`).textContent=``,d(`note-dialog`),requestAnimationFrame(()=>v(`#note-comment`).focus());else if(l===`delete`){let{error:t}=await e.from(`annotations`).delete().eq(`id`,s.id);if(t)return E(`删除失败：${r(t)}`,`error`);await p(),E(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await k({base:{versionId:s.version_id,authorId:s.author_id,authorName:s.author_name,category:s.category,severity:s.severity,comment:s.comment},anchor:{chapterId:s.chapter_id,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,quote:s.quote},kind:s.kind||`review`});if(e.error)return E(`恢复失败：${r(e.error)}`,`error`);await p(),E(`已恢复`,`success`)}}})}else if(l===`accept`||l===`reject`){let t=l===`accept`?`采纳`:`不采纳`,{error:n}=await e.from(`annotation_decisions`).upsert({annotation_id:s.id,version_id:c.id,decided_by:o.user.id,disposition:t},{onConflict:`annotation_id`});if(n)return E(`裁定未保存：${r(n)}`,`error`);await p()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{i.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),y()})),v(`#note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget.querySelector(`[type='submit']`),n=v(`#note-comment`).value.trim();if(!n)return H(`请填写修改建议或疑问。`);if(!i.selection)return H(`选中的原文已失效，请关闭后重新选择。`);let a=V(`category`)||`其他`;i.lastCategory=a,t.disabled=!0,t.textContent=`保存中…`;let l=!!i.editId,u=await k({base:{versionId:c.id,authorId:o.user.id,authorName:s.display_name,category:a,severity:V(`severity`)||`建议`,comment:n},anchor:i.selection,kind:`review`,editId:i.editId});if(t.disabled=!1,t.textContent=`保存`,u.error)return H(`保存失败：${r(u.error)}`);C(`note-dialog`),i.selection=null,i.editId=null,window.getSelection()?.removeAllRanges(),await p(),window.matchMedia(`(max-width: 63.99rem)`).matches&&h(`notes`),E(l?`已更新`:`已保存`,`success`)}),v(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&v(`#note-form`).requestSubmit()}),v(`#submit-chapter`).addEventListener(`click`,()=>{let e=i.annotations.filter(e=>e.chapter_id===i.chapter.id&&e.author_id===o.user.id).length;v(`#submit-copy`).textContent=T(i.members).length>1?`你在${O(i.chapter)}共留了 ${e} 条批注。提交后不可修改，待全部主编提交后开放对照。`:`你在${O(i.chapter)}共留了 ${e} 条批注，提交后将锁定不可修改。`,d(`submit-dialog`)}),v(`#confirm-submit`).addEventListener(`click`,async t=>{t.preventDefault();let n=v(`#confirm-submit`);n.disabled=!0;let{error:a}=await e.from(`chapter_submissions`).insert({version_id:c.id,chapter_id:i.chapter.id,user_id:o.user.id});if(n.disabled=!1,C(`submit-dialog`),a)return E(`提交失败：${r(a)}`,`error`);await p(),E(`本章已提交`,`success`)}),{renderNotes:y,renderSubmissionState:b}}async function U({app:t,session:c,member:h,version:g,chapters:_,members:x,availableBooks:C=[],initialChapterNumber:w}){let k=u(),j=g.book?.title||`未命名作品`,M=a(h.role),N={chapters:_,chapter:_.find(e=>e.number===w)||_[0],blocks:[],members:x,annotations:[],submissions:[],decisions:[],selection:null,editId:null,noteScope:`chapter`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function P(e){return N.submissions.some(t=>t.chapter_id===e&&t.user_id===c.user.id)}function F(e){let t=T(N.members),n=N.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function L(e){return T(N.members).length>1&&F(e)?`open`:P(e)?`done`:`draft`}document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=N.mobilePane,t.innerHTML=re({bookTitle:j,version:g,member:h,members:x,chapters:_,sessionUserId:c.user.id,isEditor:M,multiEditor:T(x).length>1,availableBooks:C});function R(){let e=v(`#desk-menu`);!e||e.hidden||(e.hidden=!0,v(`#open-menu`).setAttribute(`aria-expanded`,`false`))}function z(){clearTimeout(N.selectionHideTimer);let e=v(`#desk-selbar`);e&&(e.hidden=!0)}function B(){clearTimeout(N.selectionHideTimer),N.selectionHideTimer=setTimeout(()=>{let e=v(`#desk-selbar`);e&&(e.hidden=!0),N.selection=null,N.pendingHighlightPatch&&(N.pendingHighlightPatch=!1,W(N.findQuery))},220)}function V(e){N.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function H(e){let t=e.author_id===c.user.id,n=N.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===N.focusNoteId?`is-focus`:``].join(` `)}function U(){let e=v(`#chapter-list`);if(!e)return;let t=new Map;for(let e of N.annotations.filter(e=>e.author_id===c.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let r={draft:`未提交`,done:`已提交`,open:`可对照`};e.innerHTML=N.chapters.map(e=>{let i=D(e),a=L(e.id),o=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===N.chapter.id?`page`:`false`}">
          <span class="chapter-number">${i.short.startsWith(`楔子`)?n(i.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${n(i.name||i.label)}</strong><small>${A(e.han_count)} 字${o?` · ${o} 注`:``}</small></span>
          <i class="st" data-state="${a}" title="${r[a]}" aria-label="${r[a]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function W(e=``,{force:t=!1}={}){let n=v(`#manuscript`);if(!n)return;if(!t&&y(n)){N.pendingHighlightPatch=!0;return}N.pendingHighlightPatch=!1;let r=N.annotations.filter(e=>e.chapter_id===N.chapter.id),i=0;for(let t of N.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let a,o=!1;if(e)a=m(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),i+=(a.match(/class="find-hit"/g)||[]).length;else{let e=te(t,r,H);a=e.html,o=e.matchedCount>0}n.innerHTML!==a&&(n.innerHTML=a),n.dataset.noted=String(o)}let a=v(`#find-bar`);a&&(a.hidden=!e,e&&(v(`#find-bar-text`).textContent=`“${e}”`,v(`#find-count`).textContent=i?`${Math.min(N.findIndex+1,i)}/${i}`:`本章无匹配`,v(`#find-prev`).disabled=i<=1,v(`#find-next`).disabled=i<=1))}function oe(){let e=v(`#manuscript`);e&&(N.blocks=i(N.chapter.content),e.innerHTML=N.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"></${t}>`}).join(``),W(N.findQuery,{force:!0}))}function G(){let e=D(N.chapter);v(`#chapter-kicker`).textContent=e.label,v(`#chapter-title`).textContent=e.name||e.label,v(`#chapter-meta`).textContent=`${A(N.chapter.han_count)} 字`;let t=N.chapters.findIndex(e=>e.id===N.chapter.id);v(`#chapter-position`).textContent=`${t+1} / ${N.chapters.length}`,v(`#previous-chapter`).disabled=t<=0,v(`#next-chapter`).disabled=t>=N.chapters.length-1,b(`${O(N.chapter)} · ZENSIA 审校台`),oe(),Y.renderNotes(),Y.renderSubmissionState()}function K(e){let t=N.chapters.find(t=>t.number===e);t&&(N.chapter=t,N.findQuery=``,N.findIndex=0,history.replaceState(null,``,`?chapter=${t.number}`),U(),G(),z(),window.scrollTo({top:0,behavior:`auto`}),v(`.paper-column`)?.scrollTo?.({top:0}),V(`text`))}async function q(){let[t,n,i]=await Promise.all([e.from(`annotations`).select(`*`).eq(`version_id`,g.id).order(`created_at`),e.from(`chapter_submissions`).select(`*`).eq(`version_id`,g.id),e.from(`annotation_decisions`).select(`*`).eq(`version_id`,g.id)]);if(t.error)return E(`同步失败：${r(t.error)}`,`error`);N.annotations=t.data||[],N.submissions=n.data||[],N.decisions=i.data||[],U(),W(N.findQuery),Y.renderNotes(),Y.renderSubmissionState()}let J=ie({state:N,onCloseMenu:R,onNavigateChapter:K,onPatchHighlights:W}),Y=ae({state:N,session:c,member:h,version:g,isChapterSubmitted:P,canCompareChapter:F,onHideSelbar:z,onDataChanged:q,onSetMobilePane:V,onLocateNote:e=>{let t=N.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==N.chapter.id&&K(t.number),J.clear(),V(`text`),N.focusNoteId=e.id,W(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(N.focusTimer),N.focusTimer=setTimeout(()=>{N.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}});function se(e){N.focusNoteId=e;let t=N.annotations.find(t=>t.id===e);t&&t.chapter_id!==N.chapter.id&&(N.noteScope=`all`),window.matchMedia(`(max-width: 63.99rem)`).matches&&V(`notes`),Y.renderNotes(),W(N.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(N.focusTimer),N.focusTimer=setTimeout(()=>{N.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function X(){if(document.querySelector(`dialog[open]`))return;let e=v(`#desk-selbar`);if(!e)return;let t=ee(v(`#manuscript`));if(t.state!==`ok`)return B();if(clearTimeout(N.selectionHideTimer),P(N.chapter.id)){e.dataset.state=`locked`,N.selection=null,o(e,t.rect);return}e.dataset.state=`ok`,N.selection={...t,chapterId:N.chapter.id},o(e,t.rect)}function Z(){return{version:g,chapters:N.chapters.map(({content:e,...t})=>t),annotations:N.annotations,submissions:N.submissions,decisions:N.decisions}}v(`#sign-out`).addEventListener(`click`,()=>e.auth.signOut()),v(`#invite-reader`)?.addEventListener(`click`,()=>{let e=v(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),d(`invite-reader-dialog`),requestAnimationFrame(()=>v(`#invite-reader-email`)?.focus())}),v(`#invite-reader-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.currentTarget,i=n.querySelector(`button[type="submit"]`),a=n.querySelector(`#invite-reader-message`),o=new FormData(n).get(`email`)?.toString().trim().toLowerCase();i.disabled=!0,i.textContent=`发送中…`,a.textContent=``;let{error:s}=await e.rpc(`owner_invite_reader`,{p_version_id:g.id,p_email:o});if(s){i.disabled=!1,i.textContent=`发送邀请`,a.textContent=`邀请失败：${r(s)}`,a.dataset.kind=`error`;return}let c=new URL(window.location.origin+window.location.pathname);c.search=g.book?.slug?`?mode=read&book=${encodeURIComponent(g.book.slug)}`:`?mode=read`;let{error:l}=await e.auth.signInWithOtp({email:o,options:{emailRedirectTo:c.href}});if(i.disabled=!1,i.textContent=`发送邀请`,l){a.textContent=`已加入名单，但邮件未发出：${r(l)}`,a.dataset.kind=`error`;return}n.reset(),a.textContent=`邀请链接已发送至 ${o}，可继续邀请下一位。`,a.dataset.kind=`success`}),document.querySelectorAll(`[data-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.switchBook;if(R(),!t||t===g.book?.slug)return;let n=new URL(window.location.href);n.searchParams.set(`book`,t),n.searchParams.delete(`chapter`),window.location.href=n.href})}),v(`#export-review`).addEventListener(`click`,()=>{R(),I({...Z(),memberName:h.display_name}),E(`审校单已下载`,`success`)}),v(`#export-data`).addEventListener(`click`,()=>{R(),ne(Z()),E(`备份已下载`,`success`)}),v(`#open-menu`).addEventListener(`click`,()=>{let e=v(`#desk-menu`),t=e.hidden;e.hidden=!t,v(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),v(`#open-settings`).addEventListener(`click`,()=>d(`settings-dialog`)),v(`#desk-boss-toggle`)?.addEventListener(`click`,()=>s()),v(`#desk-stealth-prompt`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=v(`#desk-stealth-input`),n=t?.value.trim()||``;J.open(n),t&&(t.value=``)}),f(v(`#desk-selbar`)),v(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((N.overlapCursor.get(e)??-1)+1)%n.length;N.overlapCursor.set(e,t),r=n[t]}se(r)}),v(`#previous-chapter`).addEventListener(`click`,()=>K(N.chapter.number-1)),v(`#next-chapter`).addEventListener(`click`,()=>K(N.chapter.number+1)),v(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&K(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>V(e.dataset.pane))),k.on(document,`click`,e=>{e.target.closest(`.menu`)||R()}),k.on(document,`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),J.open()),e.key===`Escape`&&R()}),k.on(document,`selectionchange`,()=>{clearTimeout(N.selectionTimer),N.selectionTimer=setTimeout(X,90)}),k.on(window,`scroll`,()=>{let e=v(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(X)},{passive:!0}),k.on(window,`resize`,()=>{let e=v(`#desk-selbar`);e&&!e.hidden&&X()}),l(),S(),p(),U(),G(),await q();let Q=v(`#sync-state`),$=()=>{clearTimeout(N.refreshTimer),N.refreshTimer=setTimeout(q,140)};return N.channel=e.channel(`review-version-${g.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${g.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${g.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${g.id}`},$).subscribe(e=>{if(!Q)return;let t=e===`SUBSCRIBED`;Q.hidden=t,Q.dataset.status=t?`connected`:`connecting`,Q.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),k.addCleanup(()=>{clearTimeout(N.selectionTimer),clearTimeout(N.selectionHideTimer),clearTimeout(N.refreshTimer),clearTimeout(N.focusTimer),N.channel&&=(e.removeChannel(N.channel),null)}),{dispose:()=>k.dispose()}}export{U as mountDesk};