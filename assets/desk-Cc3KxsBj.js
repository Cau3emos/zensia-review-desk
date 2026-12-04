import{C as e,S as t,_ as n,a as r,b as i,d as a,f as o,g as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,s as g,t as ee,u as te,w as _,x as v}from"./index-hQ7HWnWQ.js";import{a as ne,c as re,i as y,l as ie,n as b,o as ae,r as oe,s as se,t as ce}from"./chapters-B-_x0Ein.js";function x(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function S(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function le({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》审校意见`,``,`- 送审版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${i}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 标注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=e.end_block_id&&e.end_block_id!==e.block_id?`${e.block_id}–${e.end_block_id}`:e.block_id;c.push(`## 第${t?.number??`?`}章 · ${t?.title??`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 审校者：${e.author_name}`,`- 段落：${r}`,`- 处理：${n?.disposition??`待裁`}`,``,`> ${e.quote.replace(/\n/g,`
> `)}`,``,e.comment,n?.response?`\n主编回应：${n.response}`:``,``)}S(`${a}-审校意见-${x()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function ue(e){S(`${e.version?.book?.title||`未命名作品`}-审校备份-${x()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var C={必须修:`must`,建议:`suggest`,疑问:`ask`},de=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],fe=[`必须修`,`建议`,`疑问`];async function w({app:x,session:S,member:w,version:T,chapters:E,members:D,initialChapterNumber:pe}){let O=u(),me=T.book?.title||`未命名作品`,k=w.role===`owner`,A={chapters:E,chapter:E.find(e=>e.number===pe)||E[0],blocks:[],members:D,annotations:[],submissions:[],decisions:[],selection:null,editId:null,noteScope:`chapter`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function j(){return A.members.filter(e=>e.role===`owner`)}function M(e){return j().some(t=>t.user_id===e)}function N(e){return A.submissions.some(t=>t.chapter_id===e&&t.user_id===S.user.id)}function P(){return N(A.chapter.id)}function F(e){let t=j(),n=A.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function he(e){return w.role===`owner`?!M(e.author_id)||F(e.chapter_id):!1}function ge(e){return j().length>1&&F(e)?`open`:N(e)?`done`:`draft`}document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=A.mobilePane,x.innerHTML=`
    <div class="desk">
      <header class="d-bar">
        <div class="d-brand">
          ${c(me)}
          <div><strong>《${v(me)}》</strong><span>${v(T.label||`当前版本`)}</span></div>
        </div>
        <div class="d-status">
          <div class="d-progress" title="已提交进度">
            <span id="review-progress">0 / ${E.length}</span>
            <i><b id="review-progress-bar"></b></i>
          </div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>
        <div class="d-actions">
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog">${a(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          ${k?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog">${a(`send`)}<span class="tool-label">邀请读者</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置">${a(`type`)}</button>
          <div class="menu">
            <button id="open-menu" class="tool" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu">${l(D,S.user.id,w.display_name)}<span class="tool-label">${v(w.display_name)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" hidden>
              <p class="menu-pop__head">${v(w.display_name)} · ${k?`主编`:`审读`}</p>
              <button id="export-review" type="button" role="menuitem">${a(`download`)}<span>导出审校单</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${a(`download`)}<span>导出备份</span><small>.json</small></button>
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
            <small>${E.length} 篇 · ${y(T.han_count)} 字</small>
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend"><span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span>${j().length>1?`<span><i class="st" data-state="open"></i>可对照</span>`:``}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${a(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${a(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${a(`right`)}</button>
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
              <button id="previous-chapter" class="button" type="button">${a(`left`)}<span>上一章</span></button>
              <span id="chapter-position"></span>
              <button id="next-chapter" class="button" type="button"><span>下一章</span>${a(`right`)}</button>
            </nav>
          </div>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head">
            <h2>批注 <small id="note-count">0</small></h2>
            <span id="blind-badge" class="blind-badge">${a(`lock`)}<span>盲审中</span></span>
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
        <button type="button" data-pane="chapters" aria-pressed="false">${a(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${a(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${a(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${a(`note`)}<span>批注</span></button>
        <span class="selbar-hint" data-for="locked">本章已提交，无法新增批注</span>
      </div>
    </div>

    ${k?`
    <dialog id="invite-reader-dialog" class="sheet sheet--compact" aria-labelledby="invite-title">
      <form id="invite-reader-form" class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请读者</h2><button type="button" class="icon-button" data-close aria-label="关闭">${a(`close`)}</button></header>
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
        <header class="sheet-head"><h2 id="note-dialog-title">添加批注</h2><button type="button" class="icon-button" data-close aria-label="关闭">${a(`close`)}</button></header>
        <blockquote id="selected-quote" class="quote"></blockquote>
        <fieldset class="field field--compact">
          <legend>类型</legend>
          <div class="chips">${de.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
        </fieldset>
        <fieldset class="field field--compact">
          <legend>级别</legend>
          <div class="seg seg--radio">${fe.map(e=>`<label data-severity="${C[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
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
          <label class="find find--big">${a(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p></div>
      </section>
    </dialog>

    ${f()}
    ${n}`;function I(){clearTimeout(A.selectionHideTimer);let e=h(`#desk-selbar`);e&&(e.hidden=!0)}function _e(){clearTimeout(A.selectionHideTimer),A.selectionHideTimer=setTimeout(()=>{let e=h(`#desk-selbar`);e&&(e.hidden=!0),A.selection=null,A.pendingHighlightPatch&&(A.pendingHighlightPatch=!1,R(A.findQuery))},220)}function ve(e){let t=e.author_id===S.user.id,n=A.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===A.focusNoteId?`is-focus`:``].join(` `)}function L(){let e=h(`#chapter-list`);if(!e)return;let t=new Map;for(let e of A.annotations.filter(e=>e.author_id===S.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n={draft:`未提交`,done:`已提交`,open:`可对照`};e.innerHTML=A.chapters.map(e=>{let r=oe(e),i=ge(e.id),a=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===A.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?v(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${v(r.name||r.label)}</strong><small>${y(e.han_count)} 字${a?` · ${a} 注`:``}</small></span>
          <i class="st" data-state="${i}" title="${n[i]}" aria-label="${n[i]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function ye(){let e=h(`#manuscript`);e&&(A.blocks=t(A.chapter.content),e.innerHTML=A.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"></${t}>`}).join(``),R(A.findQuery,{force:!0}))}function R(t=``,{force:n=!1}={}){let r=h(`#manuscript`);if(!r)return;if(!n&&te(r)){A.pendingHighlightPatch=!0;return}A.pendingHighlightPatch=!1;let i=A.annotations.filter(e=>e.chapter_id===A.chapter.id),a=0;for(let n of A.blocks){if(n.type===`divider`)continue;let r=document.getElementById(n.id);if(!r)continue;let o,s=!1;if(t)o=e(n.text,t).replaceAll(`<mark>`,`<mark class="find-hit">`),a+=(o.match(/class="find-hit"/g)||[]).length;else{let e=ie(n,i,ve);o=e.html,s=e.matchedCount>0}r.innerHTML!==o&&(r.innerHTML=o),r.dataset.noted=String(s)}let o=h(`#find-bar`);o&&(o.hidden=!t,t&&(h(`#find-bar-text`).textContent=`“${t}”`,h(`#find-count`).textContent=a?`${Math.min(A.findIndex+1,a)}/${a}`:`本章无匹配`,h(`#find-prev`).disabled=a<=1,h(`#find-next`).disabled=a<=1))}function z(){let e=oe(A.chapter);h(`#chapter-kicker`).textContent=e.label,h(`#chapter-title`).textContent=e.name||e.label,h(`#chapter-meta`).textContent=`${y(A.chapter.han_count)} 字`;let t=A.chapters.findIndex(e=>e.id===A.chapter.id);h(`#chapter-position`).textContent=`${t+1} / ${A.chapters.length}`,h(`#previous-chapter`).disabled=t<=0,h(`#next-chapter`).disabled=t>=A.chapters.length-1,document.title=`${b(A.chapter)} · ZENSIA 审校台`,ye(),B(),V()}function B(){let e=h(`#notes-list`);if(!e)return;let t=A.annotations.filter(e=>A.noteScope===`all`||e.chapter_id===A.chapter.id),n=new Map(A.decisions.map(e=>[e.annotation_id,e])),r=A.annotations.filter(e=>e.chapter_id===A.chapter.id).length;h(`#note-count`).textContent=String(r);let i=h(`#mobile-note-count`);i&&(i.hidden=r===0,i.textContent=String(r));let o=new Map(A.chapters.map((e,t)=>[e.id,t]));e.innerHTML=(A.noteScope===`all`?[...t].sort((e,t)=>(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))):[...t].sort((e,t)=>se(e.block_id)-se(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)))).map(e=>{let t=A.chapters.find(t=>t.id===e.chapter_id),r=e.author_id===S.user.id,i=n.get(e.id),o=he(e),s=!M(e.author_id),c=s?`reader`:C[e.severity]||`ask`,u=s&&ne(e),d=u?`仅划线`:e.comment,f=!!(i&&(!o||i.response));return`<article class="note-card" data-note-id="${v(e.id)}" data-own="${r}" data-severity="${c}" ${e.id===A.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${s?`<span class="sev sev--reader">读者标记</span>`:`<span class="sev sev--${c}">${v(e.severity)}</span><span class="note-cat">${v(e.category)}</span>`}
          ${A.noteScope===`all`&&t?`<span class="note-where">${v(b(t))}</span>`:``}
          <span class="note-who">${l(A.members,e.author_id,e.author_name)}${r?`我`:v(e.author_name)}</span>
        </header>
        <blockquote class="quote quote--${r?`own`:`peer`}">${v(e.quote)}</blockquote>
        <p class="note-body${u?` note-body--quiet`:``}">${v(d)}</p>
        ${f?`<p class="decision-line" data-disposition="${i.disposition===`采纳`?`accept`:`reject`}">${a(i.disposition===`采纳`?`check`:`close`)}<span>${v(i.disposition)}${i.response?` · ${v(i.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          <button type="button" data-action="locate">定位</button>
          ${r&&!N(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${o?`<span class="spacer"></span><span class="decide" role="group" aria-label="裁定"><button type="button" data-action="accept" aria-pressed="${i?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${i?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${a(`note`)}<p>${A.noteScope===`chapter`?`本章暂无批注`:`全书暂无批注`}</p><p class="empty__sub">${A.noteScope===`chapter`&&!P()?`选中正文即可添加批注。`:``}</p></div>`}function V(){let e=h(`#submission-state`);if(!e)return;let t=A.submissions.filter(e=>e.chapter_id===A.chapter.id),n=t.some(e=>e.user_id===S.user.id),r=j(),i=r.length<=1,o=F(A.chapter.id),s=h(`#submit-chapter`);s.disabled=n,s.innerHTML=n?`${a(`check`)}<span>本章已提交</span>`:`提交本章`;let c=h(`#submit-help`),u=i?n?``:`提交后本章批注锁定。`:n?o?``:`等待其他主编提交后开放对照。`:`提交后不可修改，全员提交后开放对照。`;c.textContent=u,c.hidden=!u;let d=h(`#blind-badge`);d.hidden=i,d.innerHTML=o?`${a(`eye`)}<span>可对照</span>`:`${a(`lock`)}<span>盲审中</span>`,d.dataset.open=String(o);let f=A.annotations.filter(e=>e.chapter_id===A.chapter.id&&!M(e.author_id)).length,p=!i;if(e.hidden=!p&&f===0,e.hidden)e.innerHTML=``;else{let i=r.some(e=>e.user_id===S.user.id)?r:[...r,...A.members.filter(e=>e.user_id===S.user.id)];e.innerHTML=`${p?`<ul class="people">${i.map(e=>{let r=e.user_id===S.user.id,i=t.some(t=>t.user_id===e.user_id),a=i?`已提交`:r?`审校中`:n?`待提交`:`未公开`;return`<li data-state="${i?`done`:r?`draft`:n?`waiting`:`sealed`}">${l(A.members,e.user_id,e.display_name)}<span class="people__name">${r?`我`:v(e.display_name)}</span><span class="people__state">${a}</span></li>`}).join(``)}</ul>`:``}${f?`<p class="reader-note-line">${a(`mark`)}<span>读者同步标记 ${f} 处</span></p>`:``}`}let m=new Set(A.submissions.filter(e=>e.user_id===S.user.id).map(e=>e.chapter_id)).size;h(`#review-progress`).textContent=`已提交 ${m}/${A.chapters.length}`;let g=h(`#review-progress-bar`);g&&(g.style.transform=`scaleX(${A.chapters.length?m/A.chapters.length:0})`)}async function H(){let[e,t,n]=await Promise.all([_.from(`annotations`).select(`*`).eq(`version_id`,T.id).order(`created_at`),_.from(`chapter_submissions`).select(`*`).eq(`version_id`,T.id),_.from(`annotation_decisions`).select(`*`).eq(`version_id`,T.id)]);if(e.error)return s(`同步失败：${i(e.error)}`,`error`);A.annotations=e.data||[],A.submissions=t.data||[],A.decisions=n.data||[],L(),R(A.findQuery),B(),V()}function U(e){A.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function W(e){let t=A.chapters.find(t=>t.number===e);t&&(A.chapter=t,A.findQuery=``,A.findIndex=0,history.replaceState(null,``,`?chapter=${t.number}`),L(),z(),I(),window.scrollTo({top:0,behavior:`auto`}),h(`.paper-column`)?.scrollTo?.({top:0}),U(`text`))}function G(e){let t=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!t.length)return;let n=p(e,0,t.length-1);A.findIndex=n,t.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===n)),t[n].scrollIntoView({block:`center`,behavior:`smooth`});let r=h(`#find-count`);r&&(r.textContent=`${n+1}/${t.length}`)}function be(e){A.findQuery=e,A.findIndex=0,R(e,{force:!0}),e&&requestAnimationFrame(()=>G(0))}function K(){A.findQuery=``,A.findIndex=0,R(``,{force:!0})}function xe(e){A.focusNoteId=e;let t=A.annotations.find(t=>t.id===e);t&&t.chapter_id!==A.chapter.id&&(A.noteScope=`all`),window.matchMedia(`(max-width: 63.99rem)`).matches&&U(`notes`),B(),R(A.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(A.focusTimer),A.focusTimer=setTimeout(()=>{A.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function q(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function J(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function Y(e){h(`#note-error`).textContent=e,h(`#note-error`).dataset.kind=`error`}function X(){let e=h(`#desk-menu`);!e||e.hidden||(e.hidden=!0,h(`#open-menu`).setAttribute(`aria-expanded`,`false`))}function Se(t){let n=t.target.value.trim(),r=h(`#search-results`);if(!n){r.innerHTML=`<p class="search-empty">输入人物、物件或句子，支持查找本章与全书。</p>`;return}let i=n.toLocaleLowerCase(`zh-CN`),a=0,o=A.chapters.flatMap(e=>{let t=e.content.toLocaleLowerCase(`zh-CN`),r=t.indexOf(i),o=e.title.toLocaleLowerCase(`zh-CN`).includes(i);if(r<0&&!o)return[];let s=0;for(let e=r;e>=0;e=t.indexOf(i,e+i.length))s+=1;return a+=s,r<0&&(r=0),[{chapter:e,isCurrent:e.id===A.chapter.id,count:s,snippet:e.content.slice(Math.max(0,r-30),Math.min(e.content.length,r+n.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),r.innerHTML=o.length?`<p class="search-summary">共找到 ${a} 处（${o.length} 篇）</p>`+o.map(({chapter:t,isCurrent:r,count:i,snippet:a})=>`<button type="button" data-result="${t.number}"><span class="search-title"><strong>${v(ce(t))}${r?`<em class="search-tag">本章</em>`:``}</strong><small>${i} 处</small></span><span class="search-snippet">${e(a,n)}</span></button>`).join(``):`<p class="search-empty">未找到“${v(n)}”，请换个关键词试试。</p>`}function Ce(){X(),m(`search-dialog`),requestAnimationFrame(()=>{let e=h(`#dialog-search`);e&&(A.findQuery&&!e.value&&(e.value=A.findQuery,Se({target:e})),e.focus(),e.select())})}function Z(){if(document.querySelector(`dialog[open]`))return;let e=h(`#desk-selbar`);if(!e)return;let t=re(h(`#manuscript`));if(t.state!==`ok`){_e();return}if(clearTimeout(A.selectionHideTimer),P()){e.dataset.state=`locked`,A.selection=null,d(e,t.rect);return}e.dataset.state=`ok`,A.selection={...t,chapterId:A.chapter.id},d(e,t.rect)}function we(){return{version:T,chapters:A.chapters.map(({content:e,...t})=>t),annotations:A.annotations,submissions:A.submissions,decisions:A.decisions}}h(`#sign-out`).addEventListener(`click`,()=>_.auth.signOut()),h(`#invite-reader`)?.addEventListener(`click`,()=>{let e=h(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),m(`invite-reader-dialog`),requestAnimationFrame(()=>h(`#invite-reader-email`)?.focus())}),h(`#invite-reader-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget,n=t.querySelector(`button[type="submit"]`),r=t.querySelector(`#invite-reader-message`),a=new FormData(t).get(`email`)?.toString().trim().toLowerCase();n.disabled=!0,n.textContent=`发送中…`,r.textContent=``;let{error:o}=await _.rpc(`owner_invite_reader`,{p_version_id:T.id,p_email:a});if(o){n.disabled=!1,n.textContent=`发送邀请`,r.textContent=`邀请失败：${i(o)}`,r.dataset.kind=`error`;return}let s=new URL(window.location.origin+window.location.pathname);s.search=`?mode=read`;let{error:c}=await _.auth.signInWithOtp({email:a,options:{emailRedirectTo:s.href}});if(n.disabled=!1,n.textContent=`发送邀请`,c){r.textContent=`已加入名单，但邮件未发出：${i(c)}`,r.dataset.kind=`error`;return}t.reset(),r.textContent=`邀请链接已发送至 ${a}，可继续邀请下一位。`,r.dataset.kind=`success`}),h(`#export-review`).addEventListener(`click`,()=>{X(),le({...we(),memberName:w.display_name}),s(`审校单已下载`,`success`)}),h(`#export-data`).addEventListener(`click`,()=>{X(),ue(we()),s(`备份已下载`,`success`)}),h(`#open-menu`).addEventListener(`click`,()=>{let e=h(`#desk-menu`),t=e.hidden;e.hidden=!t,h(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),h(`#open-settings`).addEventListener(`click`,()=>m(`settings-dialog`)),h(`#open-search`).addEventListener(`click`,Ce),h(`#dialog-search`).addEventListener(`input`,Se),h(`#find-prev`).addEventListener(`click`,()=>{let e=document.querySelectorAll(`#manuscript mark.find-hit`);e.length&&G((A.findIndex-1+e.length)%e.length)}),h(`#find-next`).addEventListener(`click`,()=>{let e=document.querySelectorAll(`#manuscript mark.find-hit`);e.length&&G((A.findIndex+1)%e.length)}),h(`#find-clear`).addEventListener(`click`,K),h(`#search-results`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-result]`);if(!t)return;let n=h(`#dialog-search`).value.trim(),r=Number(t.dataset.result);g(`search-dialog`),r!==A.chapter.number&&W(r),be(n)}),o(h(`#desk-selbar`)),h(`#selbar-annotate`).addEventListener(`click`,()=>{A.selection&&(A.editId=null,I(),h(`#note-dialog-title`).textContent=`添加批注`,h(`#selected-quote`).textContent=A.selection.quote,q(`category`,A.lastCategory||`文笔`),q(`severity`,`建议`),h(`#note-comment`).value=``,h(`#note-error`).textContent=``,m(`note-dialog`),requestAnimationFrame(()=>h(`#note-comment`).focus()))}),h(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((A.overlapCursor.get(e)??-1)+1)%n.length;A.overlapCursor.set(e,t),r=n[t]}xe(r)}),h(`#previous-chapter`).addEventListener(`click`,()=>W(A.chapter.number-1)),h(`#next-chapter`).addEventListener(`click`,()=>W(A.chapter.number+1)),h(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&W(Number(t.dataset.chapter))}),h(`#notes-list`).addEventListener(`click`,async e=>{let t=e.target.closest(`[data-action]`),n=e.target.closest(`[data-note-id]`);if(!t||!n)return;let r=A.annotations.find(e=>e.id===n.dataset.noteId);if(!r)return;let a=t.dataset.action;if(a===`locate`){let e=A.chapters.find(e=>e.id===r.chapter_id);e&&e.id!==A.chapter.id&&W(e.number),K(),U(`text`),A.focusNoteId=r.id,R(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(r.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(r.id)}"]`)||document.getElementById(r.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let e=document.getElementById(r.block_id);e?.classList.add(`is-target`),setTimeout(()=>e?.classList.remove(`is-target`),1800)}),clearTimeout(A.focusTimer),A.focusTimer=setTimeout(()=>{A.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}else if(a===`edit`)A.editId=r.id,A.selection={quote:r.quote,blockId:r.block_id,endBlockId:r.end_block_id||r.block_id,startOffset:r.start_offset,endOffset:r.end_offset,prefix:r.prefix,suffix:r.suffix,chapterId:r.chapter_id},h(`#note-dialog-title`).textContent=`编辑批注`,h(`#selected-quote`).textContent=r.quote,q(`category`,r.category),q(`severity`,r.severity),h(`#note-comment`).value=r.comment,h(`#note-error`).textContent=``,m(`note-dialog`),requestAnimationFrame(()=>h(`#note-comment`).focus());else if(a===`delete`){let{error:e}=await _.from(`annotations`).delete().eq(`id`,r.id);if(e)return s(`删除失败：${i(e)}`,`error`);await H(),s(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await ae({base:{versionId:r.version_id,authorId:r.author_id,authorName:r.author_name,category:r.category,severity:r.severity,comment:r.comment},anchor:{chapterId:r.chapter_id,blockId:r.block_id,endBlockId:r.end_block_id||r.block_id,startOffset:r.start_offset,endOffset:r.end_offset,prefix:r.prefix,suffix:r.suffix,quote:r.quote},kind:r.kind||`review`});if(e.error)return s(`恢复失败：${i(e.error)}`,`error`);await H(),s(`已恢复`,`success`)}}})}else if(a===`accept`||a===`reject`){let e=a===`accept`?`采纳`:`不采纳`,{error:t}=await _.from(`annotation_decisions`).upsert({annotation_id:r.id,version_id:T.id,decided_by:S.user.id,disposition:e},{onConflict:`annotation_id`});if(t)return s(`裁定未保存：${i(t)}`,`error`);await H()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{A.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),B()})),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>U(e.dataset.pane))),h(`#note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=e.currentTarget.querySelector(`[type='submit']`),n=h(`#note-comment`).value.trim();if(!n)return Y(`请填写修改建议或疑问。`);if(!A.selection)return Y(`选中的原文已失效，请关闭后重新选择。`);let r=J(`category`)||`其他`;A.lastCategory=r,t.disabled=!0,t.textContent=`保存中…`;let a=!!A.editId,o=await ae({base:{versionId:T.id,authorId:S.user.id,authorName:w.display_name,category:r,severity:J(`severity`)||`建议`,comment:n},anchor:A.selection,kind:`review`,editId:A.editId});if(t.disabled=!1,t.textContent=`保存`,o.error)return Y(`保存失败：${i(o.error)}`);g(`note-dialog`),A.selection=null,A.editId=null,window.getSelection()?.removeAllRanges(),await H(),window.matchMedia(`(max-width: 63.99rem)`).matches&&U(`notes`),s(a?`已更新`:`已保存`,`success`)}),h(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&h(`#note-form`).requestSubmit()}),h(`#submit-chapter`).addEventListener(`click`,()=>{let e=A.annotations.filter(e=>e.chapter_id===A.chapter.id&&e.author_id===S.user.id).length;h(`#submit-copy`).textContent=j().length>1?`你在${b(A.chapter)}共留了 ${e} 条批注。提交后不可修改，待全部主编提交后开放对照。`:`你在${b(A.chapter)}共留了 ${e} 条批注，提交后将锁定不可修改。`,m(`submit-dialog`)}),h(`#confirm-submit`).addEventListener(`click`,async e=>{e.preventDefault();let t=h(`#confirm-submit`);t.disabled=!0;let{error:n}=await _.from(`chapter_submissions`).insert({version_id:T.id,chapter_id:A.chapter.id,user_id:S.user.id});if(t.disabled=!1,g(`submit-dialog`),n)return s(`提交失败：${i(n)}`,`error`);await H(),s(`本章已提交`,`success`)}),O.on(document,`click`,e=>{e.target.closest(`.menu`)||X()}),O.on(document,`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),Ce()),e.key===`Escape`&&X()}),O.on(document,`selectionchange`,()=>{clearTimeout(A.selectionTimer),A.selectionTimer=setTimeout(Z,90)}),O.on(window,`scroll`,()=>{let e=h(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(Z)},{passive:!0}),O.on(window,`resize`,()=>{let e=h(`#desk-selbar`);e&&!e.hidden&&Z()}),r(),ee(),L(),z(),await H();let Q=h(`#sync-state`),$=()=>{clearTimeout(A.refreshTimer),A.refreshTimer=setTimeout(H,140)};return A.channel=_.channel(`review-version-${T.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${T.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${T.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${T.id}`},$).subscribe(e=>{if(!Q)return;let t=e===`SUBSCRIBED`;Q.hidden=t,Q.dataset.status=t?`connected`:`connecting`,Q.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),O.addCleanup(()=>{clearTimeout(A.selectionTimer),clearTimeout(A.selectionHideTimer),clearTimeout(A.refreshTimer),clearTimeout(A.focusTimer),A.channel&&=(_.removeChannel(A.channel),null)}),{dispose:()=>O.dispose()}}export{w as mountDesk};