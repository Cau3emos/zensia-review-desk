import{C as e,D as t,E as n,T as r,_ as i,a,b as o,d as s,f as c,g as l,h as u,i as d,l as f,m as p,n as m,o as h,p as g,r as _,s as v,t as y,u as b,v as x,w as S,y as C}from"./index-BJffgJbJ.js";import{a as w,c as T,i as E,l as D,n as O,o as k,r as A,s as j,t as M}from"./annotations-DNwQdOlL.js";function N(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function P(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function F({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》审校意见`,``,`- 送审版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${i}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 标注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=e.end_block_id&&e.end_block_id!==e.block_id?`${e.block_id}–${e.end_block_id}`:e.block_id;c.push(`## 第${t?.number??`?`}章 · ${t?.title??`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 审校者：${e.author_name}`,`- 段落：${r}`,`- 处理：${n?.disposition??`待裁`}`,``,`> ${e.quote.replace(/\n/g,`
> `)}`,``,e.comment,n?.response?`\n主编回应：${n.response}`:``,``)}P(`${a}-审校意见-${N()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function I(e){P(`${e.version?.book?.title||`未命名作品`}-审校备份-${N()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var L={必须修:`must`,建议:`suggest`,疑问:`ask`},R=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],z=[`必须修`,`建议`,`疑问`];function B({bookTitle:e,version:t,member:n,members:r,chapters:a,sessionUserId:o,isEditor:c,multiEditor:l}){return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-brand">
          ${u(e)}
          <div><strong>《${S(e)}》</strong><span>${S(t.label||`当前版本`)}</span></div>
        </div>
        <div class="d-status">
          <div class="d-progress" title="已提交进度">
            <span id="review-progress">0 / ${a.length}</span>
            <i><b id="review-progress-bar"></b></i>
          </div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>
        <div class="d-actions">
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog">${s(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          ${c?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog">${s(`send`)}<span class="tool-label">邀请读者</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置">${s(`type`)}</button>
          <div class="menu">
            <button id="open-menu" class="tool" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu">${d(r,o,n.display_name)}<span class="tool-label">${S(n.display_name)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" hidden>
              <p class="menu-pop__head">${S(n.display_name)} · ${c?`主编`:`审读`}</p>
              <button id="export-review" type="button" role="menuitem">${s(`download`)}<span>导出审校单</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${s(`download`)}<span>导出备份</span><small>.json</small></button>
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
            <small>${a.length} 篇 · ${k(t.han_count)} 字</small>
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend"><span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span>${l?`<span><i class="st" data-state="open"></i>可对照</span>`:``}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${s(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${s(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${s(`right`)}</button>
              <button id="find-clear" class="text-button" type="button">清除</button>
            </div>
          </div>
          <div class="paper">
            <header class="paper-head">
              <p class="paper-kicker"><span id="chapter-kicker"></span><span id="chapter-meta"></span></p>
              <h1 id="chapter-title"></h1>
            </header>
            <article id="manuscript" class="manuscript"></article>
            <nav class="chapter-turn" aria-label="章节翻页">
              <button id="previous-chapter" class="button" type="button">${s(`left`)}<span>上一章</span></button>
              <span id="chapter-position"></span>
              <button id="next-chapter" class="button" type="button"><span>下一章</span>${s(`right`)}</button>
            </nav>
          </div>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head">
            <h2>批注 <small id="note-count">0</small></h2>
            <span id="blind-badge" class="blind-badge">${s(`lock`)}<span>盲审中</span></span>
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
        <button type="button" data-pane="chapters" aria-pressed="false">${s(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${s(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${s(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${s(`note`)}<span>批注</span></button>
        <span class="selbar-hint" data-for="locked">本章已提交，无法新增批注</span>
      </div>
    </div>

    ${c?`
    <dialog id="invite-reader-dialog" class="sheet sheet--compact" aria-labelledby="invite-title">
      <form id="invite-reader-form" class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请读者</h2><button type="button" class="icon-button" data-close aria-label="关闭">${s(`close`)}</button></header>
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
        <header class="sheet-head"><h2 id="note-dialog-title">添加批注</h2><button type="button" class="icon-button" data-close aria-label="关闭">${s(`close`)}</button></header>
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
          <label class="find find--big">${s(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p></div>
      </section>
    </dialog>

    ${m()}
    ${i}`}function ee({state:e,onCloseMenu:t,onNavigateChapter:r,onPatchHighlights:i}){function a(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=h(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=_(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,i(t,{force:!0}),t&&requestAnimationFrame(()=>a(0))}function s(){e.findQuery=``,e.findIndex=0,i(``,{force:!0})}function c(t){let r=_(`#search-results`);if(!t){r.innerHTML=`<p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p>`;return}let i=t.toLocaleLowerCase(`zh-CN`),a=0,o=e.chapters.flatMap(n=>{let r=n.content.toLocaleLowerCase(`zh-CN`),o=r.indexOf(i),s=n.title.toLocaleLowerCase(`zh-CN`).includes(i);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=r.indexOf(i,e+i.length))c+=1;return a+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),r.innerHTML=o.length?`<p class="search-summary">共找到 ${a} 处（${o.length} 篇）</p>`+o.map(({chapter:e,isCurrent:r,count:i,snippet:a})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${S(A(e))}${r?`<em class="search-tag">本章</em>`:``}</strong><small>${i} 处</small></span><span class="search-snippet">${n(a,t)}</span></button>`).join(``):`<p class="search-empty">未找到“${S(t)}”，请换个关键词试试。</p>`}function l(){t(),g(`search-dialog`),requestAnimationFrame(()=>{let t=_(`#dialog-search`);t&&(e.findQuery&&!t.value&&(t.value=e.findQuery,c(e.findQuery)),t.focus(),t.select())})}return _(`#open-search`).addEventListener(`click`,l),_(`#dialog-search`).addEventListener(`input`,e=>c(e.target.value.trim())),_(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex-1+t.length)%t.length)}),_(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&a((e.findIndex+1)%t.length)}),_(`#find-clear`).addEventListener(`click`,s),_(`#search-results`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-result]`);if(!n)return;let i=_(`#dialog-search`).value.trim(),a=Number(n.dataset.result);v(`search-dialog`),a!==e.chapter.number&&r(a),o(i)}),{open:l,clear:s}}function V(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function H(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function U(e){_(`#note-error`).textContent=e,_(`#note-error`).dataset.kind=`error`}function te({state:n,session:r,member:i,version:a,isChapterSubmitted:c,canCompareChapter:u,onHideSelbar:f,onDataChanged:p,onLocateNote:m,onSetMobilePane:h}){function y(e){return C(i.role)?!o(n.members,e.author_id)||u(e.chapter_id):!1}function b(){let e=_(`#notes-list`);if(!e)return;let t=n.annotations.filter(e=>n.noteScope===`all`||e.chapter_id===n.chapter.id),i=new Map(n.decisions.map(e=>[e.annotation_id,e])),a=n.annotations.filter(e=>e.chapter_id===n.chapter.id).length;_(`#note-count`).textContent=String(a);let l=_(`#mobile-note-count`);l&&(l.hidden=a===0,l.textContent=String(a));let u=new Map(n.chapters.map((e,t)=>[e.id,t]));e.innerHTML=(n.noteScope===`all`?[...t].sort((e,t)=>(u.get(e.chapter_id)??0)-(u.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))):[...t].sort((e,t)=>j(e.block_id)-j(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)))).map(e=>{let t=n.chapters.find(t=>t.id===e.chapter_id),a=e.author_id===r.user.id,l=i.get(e.id),u=y(e),f=!o(n.members,e.author_id),p=f?`reader`:L[e.severity]||`ask`,m=f&&M(e),h=m?`仅划线`:e.comment,g=!!(l&&(!u||l.response));return`<article class="note-card" data-note-id="${S(e.id)}" data-own="${a}" data-severity="${p}" ${e.id===n.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${f?`<span class="sev sev--reader">读者标记</span>`:`<span class="sev sev--${p}">${S(e.severity)}</span><span class="note-cat">${S(e.category)}</span>`}
          ${n.noteScope===`all`&&t?`<span class="note-where">${S(E(t))}</span>`:``}
          <span class="note-who">${d(n.members,e.author_id,e.author_name)}${a?`我`:S(e.author_name)}</span>
        </header>
        <blockquote class="quote quote--${a?`own`:`peer`}">${S(e.quote)}</blockquote>
        <p class="note-body${m?` note-body--quiet`:``}">${S(h)}</p>
        ${g?`<p class="decision-line" data-disposition="${l.disposition===`采纳`?`accept`:`reject`}">${s(l.disposition===`采纳`?`check`:`close`)}<span>${S(l.disposition)}${l.response?` · ${S(l.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          <button type="button" data-action="locate">定位</button>
          ${a&&!c(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${u?`<span class="spacer"></span><span class="decide" role="group" aria-label="裁定"><button type="button" data-action="accept" aria-pressed="${l?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${l?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${s(`note`)}<p>${n.noteScope===`chapter`?`本章暂无批注`:`全书暂无批注`}</p><p class="empty__sub">${n.noteScope===`chapter`&&!c(n.chapter.id)?`选中正文即可添加批注。`:``}</p></div>`}function w(){let e=_(`#submission-state`);if(!e)return;let t=n.submissions.filter(e=>e.chapter_id===n.chapter.id),i=t.some(e=>e.user_id===r.user.id),a=x(n.members),c=a.length<=1,l=u(n.chapter.id),f=_(`#submit-chapter`);f.disabled=i,f.innerHTML=i?`${s(`check`)}<span>本章已提交</span>`:`提交本章`;let p=_(`#submit-help`),m=c?i?``:`提交后本章批注锁定。`:i?l?``:`等待其他主编提交后开放对照。`:`提交后不可修改，全员提交后开放对照。`;p.textContent=m,p.hidden=!m;let h=_(`#blind-badge`);h.hidden=c,h.innerHTML=l?`${s(`eye`)}<span>可对照</span>`:`${s(`lock`)}<span>盲审中</span>`,h.dataset.open=String(l);let g=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&!o(n.members,e.author_id)).length,v=!c;if(e.hidden=!v&&g===0,e.hidden)e.innerHTML=``;else{let o=a.some(e=>e.user_id===r.user.id)?a:[...a,...n.members.filter(e=>e.user_id===r.user.id)];e.innerHTML=`${v?`<ul class="people">${o.map(e=>{let a=e.user_id===r.user.id,o=t.some(t=>t.user_id===e.user_id),s=o?`已提交`:a?`审校中`:i?`待提交`:`未公开`;return`<li data-state="${o?`done`:a?`draft`:i?`waiting`:`sealed`}">${d(n.members,e.user_id,e.display_name)}<span class="people__name">${a?`我`:S(e.display_name)}</span><span class="people__state">${s}</span></li>`}).join(``)}</ul>`:``}${g?`<p class="reader-note-line">${s(`mark`)}<span>读者同步标记 ${g} 处</span></p>`:``}`}let y=new Set(n.submissions.filter(e=>e.user_id===r.user.id).map(e=>e.chapter_id)).size;_(`#review-progress`).textContent=`已提交 ${y}/${n.chapters.length}`;let b=_(`#review-progress-bar`);b&&(b.style.transform=`scaleX(${n.chapters.length?y/n.chapters.length:0})`)}function T(){n.selection&&(n.editId=null,f(),_(`#note-dialog-title`).textContent=`添加批注`,_(`#selected-quote`).textContent=n.selection.quote,V(`category`,n.lastCategory||`文笔`),V(`severity`,`建议`),_(`#note-comment`).value=``,_(`#note-error`).textContent=``,g(`note-dialog`),requestAnimationFrame(()=>_(`#note-comment`).focus()))}return _(`#selbar-annotate`).addEventListener(`click`,T),_(`#notes-list`).addEventListener(`click`,async i=>{let o=i.target.closest(`[data-action]`),s=i.target.closest(`[data-note-id]`);if(!o||!s)return;let c=n.annotations.find(e=>e.id===s.dataset.noteId);if(!c)return;let u=o.dataset.action;if(u===`locate`)m(c);else if(u===`edit`)n.editId=c.id,n.selection={quote:c.quote,blockId:c.block_id,endBlockId:c.end_block_id||c.block_id,startOffset:c.start_offset,endOffset:c.end_offset,prefix:c.prefix,suffix:c.suffix,chapterId:c.chapter_id},_(`#note-dialog-title`).textContent=`编辑批注`,_(`#selected-quote`).textContent=c.quote,V(`category`,c.category),V(`severity`,c.severity),_(`#note-comment`).value=c.comment,_(`#note-error`).textContent=``,g(`note-dialog`),requestAnimationFrame(()=>_(`#note-comment`).focus());else if(u===`delete`){let{error:n}=await t.from(`annotations`).delete().eq(`id`,c.id);if(n)return l(`删除失败：${e(n)}`,`error`);await p(),l(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await O({base:{versionId:c.version_id,authorId:c.author_id,authorName:c.author_name,category:c.category,severity:c.severity,comment:c.comment},anchor:{chapterId:c.chapter_id,blockId:c.block_id,endBlockId:c.end_block_id||c.block_id,startOffset:c.start_offset,endOffset:c.end_offset,prefix:c.prefix,suffix:c.suffix,quote:c.quote},kind:c.kind||`review`});if(t.error)return l(`恢复失败：${e(t.error)}`,`error`);await p(),l(`已恢复`,`success`)}}})}else if(u===`accept`||u===`reject`){let n=u===`accept`?`采纳`:`不采纳`,{error:i}=await t.from(`annotation_decisions`).upsert({annotation_id:c.id,version_id:a.id,decided_by:r.user.id,disposition:n},{onConflict:`annotation_id`});if(i)return l(`裁定未保存：${e(i)}`,`error`);await p()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{n.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),b()})),_(`#note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let o=t.currentTarget.querySelector(`[type='submit']`),s=_(`#note-comment`).value.trim();if(!s)return U(`请填写修改建议或疑问。`);if(!n.selection)return U(`选中的原文已失效，请关闭后重新选择。`);let c=H(`category`)||`其他`;n.lastCategory=c,o.disabled=!0,o.textContent=`保存中…`;let u=!!n.editId,d=await O({base:{versionId:a.id,authorId:r.user.id,authorName:i.display_name,category:c,severity:H(`severity`)||`建议`,comment:s},anchor:n.selection,kind:`review`,editId:n.editId});if(o.disabled=!1,o.textContent=`保存`,d.error)return U(`保存失败：${e(d.error)}`);v(`note-dialog`),n.selection=null,n.editId=null,window.getSelection()?.removeAllRanges(),await p(),window.matchMedia(`(max-width: 63.99rem)`).matches&&h(`notes`),l(u?`已更新`:`已保存`,`success`)}),_(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&_(`#note-form`).requestSubmit()}),_(`#submit-chapter`).addEventListener(`click`,()=>{let e=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&e.author_id===r.user.id).length;_(`#submit-copy`).textContent=x(n.members).length>1?`你在${E(n.chapter)}共留了 ${e} 条批注。提交后不可修改，待全部主编提交后开放对照。`:`你在${E(n.chapter)}共留了 ${e} 条批注，提交后将锁定不可修改。`,g(`submit-dialog`)}),_(`#confirm-submit`).addEventListener(`click`,async i=>{i.preventDefault();let o=_(`#confirm-submit`);o.disabled=!0;let{error:s}=await t.from(`chapter_submissions`).insert({version_id:a.id,chapter_id:n.chapter.id,user_id:r.user.id});if(o.disabled=!1,v(`submit-dialog`),s)return l(`提交失败：${e(s)}`,`error`);await p(),l(`本章已提交`,`success`)}),{renderNotes:b,renderSubmissionState:w}}async function W({app:i,session:o,member:s,version:u,chapters:d,members:m,initialChapterNumber:h}){let v=f(),O=u.book?.title||`未命名作品`,A=C(s.role),j={chapters:d,chapter:d.find(e=>e.number===h)||d[0],blocks:[],members:m,annotations:[],submissions:[],decisions:[],selection:null,editId:null,noteScope:`chapter`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function M(e){return j.submissions.some(t=>t.chapter_id===e&&t.user_id===o.user.id)}function N(e){let t=x(j.members),n=j.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function P(e){return x(j.members).length>1&&N(e)?`open`:M(e)?`done`:`draft`}document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=j.mobilePane,i.innerHTML=B({bookTitle:O,version:u,member:s,members:m,chapters:d,sessionUserId:o.user.id,isEditor:A,multiEditor:x(m).length>1});function L(){let e=_(`#desk-menu`);!e||e.hidden||(e.hidden=!0,_(`#open-menu`).setAttribute(`aria-expanded`,`false`))}function R(){clearTimeout(j.selectionHideTimer);let e=_(`#desk-selbar`);e&&(e.hidden=!0)}function z(){clearTimeout(j.selectionHideTimer),j.selectionHideTimer=setTimeout(()=>{let e=_(`#desk-selbar`);e&&(e.hidden=!0),j.selection=null,j.pendingHighlightPatch&&(j.pendingHighlightPatch=!1,W(j.findQuery))},220)}function V(e){j.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function H(e){let t=e.author_id===o.user.id,n=j.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===j.focusNoteId?`is-focus`:``].join(` `)}function U(){let e=_(`#chapter-list`);if(!e)return;let t=new Map;for(let e of j.annotations.filter(e=>e.author_id===o.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n={draft:`未提交`,done:`已提交`,open:`可对照`};e.innerHTML=j.chapters.map(e=>{let r=w(e),i=P(e.id),a=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===j.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?S(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${S(r.name||r.label)}</strong><small>${k(e.han_count)} 字${a?` · ${a} 注`:``}</small></span>
          <i class="st" data-state="${i}" title="${n[i]}" aria-label="${n[i]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function W(e=``,{force:t=!1}={}){let r=_(`#manuscript`);if(!r)return;if(!t&&b(r)){j.pendingHighlightPatch=!0;return}j.pendingHighlightPatch=!1;let i=j.annotations.filter(e=>e.chapter_id===j.chapter.id),a=0;for(let t of j.blocks){if(t.type===`divider`)continue;let r=document.getElementById(t.id);if(!r)continue;let o,s=!1;if(e)o=n(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),a+=(o.match(/class="find-hit"/g)||[]).length;else{let e=D(t,i,H);o=e.html,s=e.matchedCount>0}r.innerHTML!==o&&(r.innerHTML=o),r.dataset.noted=String(s)}let o=_(`#find-bar`);o&&(o.hidden=!e,e&&(_(`#find-bar-text`).textContent=`“${e}”`,_(`#find-count`).textContent=a?`${Math.min(j.findIndex+1,a)}/${a}`:`本章无匹配`,_(`#find-prev`).disabled=a<=1,_(`#find-next`).disabled=a<=1))}function ne(){let e=_(`#manuscript`);e&&(j.blocks=r(j.chapter.content),e.innerHTML=j.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"></${t}>`}).join(``),W(j.findQuery,{force:!0}))}function G(){let e=w(j.chapter);_(`#chapter-kicker`).textContent=e.label,_(`#chapter-title`).textContent=e.name||e.label,_(`#chapter-meta`).textContent=`${k(j.chapter.han_count)} 字`;let t=j.chapters.findIndex(e=>e.id===j.chapter.id);_(`#chapter-position`).textContent=`${t+1} / ${j.chapters.length}`,_(`#previous-chapter`).disabled=t<=0,_(`#next-chapter`).disabled=t>=j.chapters.length-1,document.title=`${E(j.chapter)} · ZENSIA 审校台`,ne(),Y.renderNotes(),Y.renderSubmissionState()}function K(e){let t=j.chapters.find(t=>t.number===e);t&&(j.chapter=t,j.findQuery=``,j.findIndex=0,history.replaceState(null,``,`?chapter=${t.number}`),U(),G(),R(),window.scrollTo({top:0,behavior:`auto`}),_(`.paper-column`)?.scrollTo?.({top:0}),V(`text`))}async function q(){let[n,r,i]=await Promise.all([t.from(`annotations`).select(`*`).eq(`version_id`,u.id).order(`created_at`),t.from(`chapter_submissions`).select(`*`).eq(`version_id`,u.id),t.from(`annotation_decisions`).select(`*`).eq(`version_id`,u.id)]);if(n.error)return l(`同步失败：${e(n.error)}`,`error`);j.annotations=n.data||[],j.submissions=r.data||[],j.decisions=i.data||[],U(),W(j.findQuery),Y.renderNotes(),Y.renderSubmissionState()}let J=ee({state:j,onCloseMenu:L,onNavigateChapter:K,onPatchHighlights:W}),Y=te({state:j,session:o,member:s,version:u,isChapterSubmitted:M,canCompareChapter:N,onHideSelbar:R,onDataChanged:q,onSetMobilePane:V,onLocateNote:e=>{let t=j.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==j.chapter.id&&K(t.number),J.clear(),V(`text`),j.focusNoteId=e.id,W(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(j.focusTimer),j.focusTimer=setTimeout(()=>{j.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}});function re(e){j.focusNoteId=e;let t=j.annotations.find(t=>t.id===e);t&&t.chapter_id!==j.chapter.id&&(j.noteScope=`all`),window.matchMedia(`(max-width: 63.99rem)`).matches&&V(`notes`),Y.renderNotes(),W(j.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(j.focusTimer),j.focusTimer=setTimeout(()=>{j.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function X(){if(document.querySelector(`dialog[open]`))return;let e=_(`#desk-selbar`);if(!e)return;let t=T(_(`#manuscript`));if(t.state!==`ok`)return z();if(clearTimeout(j.selectionHideTimer),M(j.chapter.id)){e.dataset.state=`locked`,j.selection=null,p(e,t.rect);return}e.dataset.state=`ok`,j.selection={...t,chapterId:j.chapter.id},p(e,t.rect)}function Z(){return{version:u,chapters:j.chapters.map(({content:e,...t})=>t),annotations:j.annotations,submissions:j.submissions,decisions:j.decisions}}_(`#sign-out`).addEventListener(`click`,()=>t.auth.signOut()),_(`#invite-reader`)?.addEventListener(`click`,()=>{let e=_(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),g(`invite-reader-dialog`),requestAnimationFrame(()=>_(`#invite-reader-email`)?.focus())}),_(`#invite-reader-form`)?.addEventListener(`submit`,async n=>{n.preventDefault();let r=n.currentTarget,i=r.querySelector(`button[type="submit"]`),a=r.querySelector(`#invite-reader-message`),o=new FormData(r).get(`email`)?.toString().trim().toLowerCase();i.disabled=!0,i.textContent=`发送中…`,a.textContent=``;let{error:s}=await t.rpc(`owner_invite_reader`,{p_version_id:u.id,p_email:o});if(s){i.disabled=!1,i.textContent=`发送邀请`,a.textContent=`邀请失败：${e(s)}`,a.dataset.kind=`error`;return}let c=new URL(window.location.origin+window.location.pathname);c.search=`?mode=read`;let{error:l}=await t.auth.signInWithOtp({email:o,options:{emailRedirectTo:c.href}});if(i.disabled=!1,i.textContent=`发送邀请`,l){a.textContent=`已加入名单，但邮件未发出：${e(l)}`,a.dataset.kind=`error`;return}r.reset(),a.textContent=`邀请链接已发送至 ${o}，可继续邀请下一位。`,a.dataset.kind=`success`}),_(`#export-review`).addEventListener(`click`,()=>{L(),F({...Z(),memberName:s.display_name}),l(`审校单已下载`,`success`)}),_(`#export-data`).addEventListener(`click`,()=>{L(),I(Z()),l(`备份已下载`,`success`)}),_(`#open-menu`).addEventListener(`click`,()=>{let e=_(`#desk-menu`),t=e.hidden;e.hidden=!t,_(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),_(`#open-settings`).addEventListener(`click`,()=>g(`settings-dialog`)),c(_(`#desk-selbar`)),_(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((j.overlapCursor.get(e)??-1)+1)%n.length;j.overlapCursor.set(e,t),r=n[t]}re(r)}),_(`#previous-chapter`).addEventListener(`click`,()=>K(j.chapter.number-1)),_(`#next-chapter`).addEventListener(`click`,()=>K(j.chapter.number+1)),_(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&K(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>V(e.dataset.pane))),v.on(document,`click`,e=>{e.target.closest(`.menu`)||L()}),v.on(document,`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),J.open()),e.key===`Escape`&&L()}),v.on(document,`selectionchange`,()=>{clearTimeout(j.selectionTimer),j.selectionTimer=setTimeout(X,90)}),v.on(window,`scroll`,()=>{let e=_(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(X)},{passive:!0}),v.on(window,`resize`,()=>{let e=_(`#desk-selbar`);e&&!e.hidden&&X()}),a(),y(),U(),G(),await q();let Q=_(`#sync-state`),$=()=>{clearTimeout(j.refreshTimer),j.refreshTimer=setTimeout(q,140)};return j.channel=t.channel(`review-version-${u.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${u.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${u.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${u.id}`},$).subscribe(e=>{if(!Q)return;let t=e===`SUBSCRIBED`;Q.hidden=t,Q.dataset.status=t?`connected`:`connecting`,Q.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),v.addCleanup(()=>{clearTimeout(j.selectionTimer),clearTimeout(j.selectionHideTimer),clearTimeout(j.refreshTimer),clearTimeout(j.focusTimer),j.channel&&=(t.removeChannel(j.channel),null)}),{dispose:()=>v.dispose()}}export{W as mountDesk};