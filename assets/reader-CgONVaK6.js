import{A as e,F as t,M as n,N as r,O as i,S as a,T as o,_ as s,a as c,b as l,c as u,d,f,g as p,h as m,i as h,j as g,k as _,l as v,m as y,n as b,o as x,p as S,r as C,t as ee,u as w,v as T,y as E}from"./index-CyHffJtD.js";import{d as D,i as O,n as k,o as A,r as te,s as j,t as M,u as N}from"./annotations-Dhetr7YB.js";function P({bookTitle:e,hasProgress:t,maskedUserEmail:r,availableBooks:i=[]}){let a=n(e),o=i.length>1,s=o?i.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-reader-switch-book="${n(e.slug)}" class="r-book-item${e.active?` is-active`:``}">
        <span class="r-book-item__seal" aria-hidden="true">${n(Array.from(e.title)[0]||`书`)}</span>
        <strong>《${n(e.title)}》</strong>
        <span class="r-book-item__mark">${e.active?y(`check`):``}</span>
      </button>`).join(``):``,c=o?`<nav class="r-shelf" aria-label="切换作品">${i.map(e=>`<button type="button" data-reader-switch-book="${n(e.slug)}" aria-current="${e.active?`true`:`false`}" class="r-shelf__btn${e.active?` is-active`:``}">《${n(e.title)}》</button>`).join(``)}</nav>`:``,u=o?`
      <div class="r-book-switch stealth-hide">
        <button id="reader-open-books" class="r-bar__title-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="reader-book-menu" title="切换作品">
          <strong>《${a}》</strong>${y(`chevronDown`)}
        </button>
        <div id="reader-book-menu" class="r-book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="r-book-pop__head">书架</p>
          ${s}
        </div>
      </div>`:`<strong class="r-bar__title stealth-hide">《${a}》</strong>`;return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${t?``:`hidden`}>${y(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          ${u}
          <strong class="r-bar__title stealth-only" data-stealth-brand-name>Antigravity</strong>
          <div class="r-bar__actions">
            <button id="reader-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
            <button id="reader-toggle-tts" class="icon-button" type="button" aria-pressed="false" aria-label="朗读本章" title="朗读本章" ${t?``:`hidden`}>${y(`headphones`)}</button>
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${y(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${y(`mark`)}<span>笔记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${c}
        ${T(e)}
        <h1>《${a}》</h1>
        <ol class="r-rules">
          <li>按平时的节奏读就好，读到哪都会自动记下。</li>
          <li>选中文字可随时划线、记想法，发给作者前只有你自己能看到。</li>
          <li>这是未公开的试读稿，读完前先别查资料，也先别和人聊起情节。</li>
        </ol>
        <button id="start-reading" class="button button--accent button--lg" type="button">${t?`继续阅读`:`开始阅读`}</button>
      </section>

      <section id="reader-page" class="r-page" hidden>
        <div class="stealth-only--block stealth-turn-head" aria-hidden="true">
          <div class="stealth-user-bubble">请通读下面这段长文档并记录逻辑存疑处。</div>
          <div class="stealth-agent-meta"><span class="stealth-agent-dot"></span><span data-stealth-agent-badge>Antigravity · Workspace Review</span></div>
        </div>
        <header class="r-chapter-head">
          <p id="reader-chapter-kicker" class="r-chapter-kicker"></p>
          <h1 id="reader-chapter-title"></h1>
        </header>
        <article id="reader-manuscript" class="manuscript"></article>
        <nav class="r-end" aria-label="章节翻页">
          <p class="r-end__mark" aria-hidden="true"><i></i></p>
          <button id="reader-next" class="r-next" type="button">
            <small id="reader-next-kicker">下一章</small>
            <span id="reader-next-label"></span>
            ${y(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${y(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${T(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">随时可以翻看或补充笔记，准备好了再发给作者。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${y(`mark`)}<span>查看我的笔记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${y(`list`)}<span>回到目录</span></button>
        </div>
        ${o?`<div class="r-finish__shelf"><p class="r-finish__shelf-label">读其他作品</p>${c}</div>`:``}
      </section>

      ${O(`reader-tts`)}

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${y(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${y(`note`)}<span>写想法</span></button>
        <button id="reader-selbar-speak" type="button" data-for="ok">${y(`headphones`)}<span>朗读</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
          <blockquote id="reader-selected-quote" class="quote"></blockquote>
          <label class="field">
            <span>想法（选填）</span>
            <textarea id="reader-note-text" rows="3" placeholder="记下此刻的直觉、感受或疑问…"></textarea>
          </label>
          <p id="reader-note-error" class="form-message" role="status" aria-live="polite"></p>
          <div class="sheet-actions">
            <button id="reader-delete-note" class="text-button text-button--danger" type="button" hidden>删除这条</button>
            <span class="spacer"></span>
            <button id="reader-cancel-note" class="button" type="button" data-close>取消</button>
            <button id="reader-save-note" class="button button--accent" type="submit">保存</button>
          </div>
        </form>
      </dialog>

      <dialog id="reader-notes-dialog" class="sheet" aria-labelledby="reader-notes-title">
        <section class="sheet-body">
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的笔记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
          <div id="reader-notes-list" class="r-notes"></div>
          <footer class="share-box">
            <p id="reader-share-status"></p>
            <button id="reader-share-notes" class="button button--accent" type="button">发给作者</button>
          </footer>
        </section>
      </dialog>

      <dialog id="reader-share-dialog" class="sheet sheet--compact sheet--confirm" aria-labelledby="reader-share-title">
        <section class="sheet-body">
          <h2 id="reader-share-title">把笔记发给作者？</h2>
          <p id="reader-share-copy" class="sheet-p">发过去后，作者就能看到你的划线和想法。之后你依然可以随时添改或删除。</p>
          <div class="sheet-actions"><span class="spacer"></span><button id="reader-cancel-share" class="button" type="button" data-close>先不发</button><button id="reader-confirm-share" class="button button--accent" type="button">发给作者</button></div>
        </section>
      </dialog>

      <dialog id="reader-chapters-dialog" class="sheet" aria-labelledby="reader-chapters-title">
        <section class="sheet-body">
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${y(`close`)}</button></header>
          ${o?`<div class="r-chapters-shelf"><span class="r-chapters-shelf__label">切换作品</span>${c}</div>`:``}
          <div id="reader-chapter-grid" class="r-grid"></div>
          <p class="r-grid-legend"><span><i class="dot dot--current"></i>当前</span><span><i class="dot dot--read"></i>已读</span><span><i class="dot"></i>未读</span></p>
        </section>
      </dialog>

      <dialog id="reader-jump-dialog" class="sheet sheet--compact sheet--confirm" aria-labelledby="reader-jump-title">
        <section class="sheet-body">
          <h2 id="reader-jump-title">跳到后面看？</h2>
          <p id="reader-jump-copy" class="sheet-p"></p>
          <div class="sheet-actions"><span class="spacer"></span><button id="reader-cancel-jump" class="button" type="button" data-close>先不跳</button><button id="reader-confirm-jump" class="button button--accent" type="button">跳过去</button></div>
        </section>
      </dialog>

      ${b(`<footer class="sheet-foot"><span>${n(r)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${l}
    </div>`}function F(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function ne({state:e,version:r,member:i,onHideSelbar:o,onMarksChanged:s,onLocateNote:c}){function l(){let t=x(`#reader-notes-list`);if(!t)return;let r=e.annotations.length,i=x(`#reader-note-count`);i&&(i.hidden=r===0,i.textContent=String(r));let a=x(`#reader-open-notes`);a?.setAttribute(`aria-label`,`我的笔记，${r} 条${e.notesShared?`，已发给作者`:``}`),a?.toggleAttribute(`data-shared`,e.notesShared),x(`#reader-notes-sub`).textContent=r?`共 ${r} 条 · ${e.notesShared?`作者已可见`:`仅自己可见`}`:`仅自己可见`;let o=new Map(e.chapters.map((e,t)=>[e.id,t])),s=new Map,c=[...e.annotations].sort((e,t)=>(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of c)s.has(e.chapter_id)||s.set(e.chapter_id,[]),s.get(e.chapter_id).push(e);t.innerHTML=[...s.entries()].map(([t,r])=>{let i=e.chapters.find(e=>e.id===t);return`<section class="r-notes__group">
        <h3>${i?n(A(i)):`其他章节`}</h3>
        ${r.map(e=>{let t=M(e)?``:`<p>${n(e.comment)}</p>`;return`<article class="r-note" data-note-id="${n(e.id)}">
            <blockquote class="quote">${n(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">看原文</button><button type="button" data-reader-note-action="edit">${t?`修改`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${y(`mark`)}<p>还没有笔记</p><p class="empty__sub">读到有感触的地方，选中文字就能划线或记下想法。</p></div>`;let l=x(`#reader-share-notes`),u=x(`#reader-share-status`);l.disabled=e.notesShared||r===0,l.innerHTML=e.notesShared?`${y(`check`)}<span>已发给作者</span>`:`发给作者`,u.textContent=e.notesShared?`作者已经能看到你的笔记了，后续添改也会自动更新。`:`读完后可以发给作者，发过之后也随时能改。`}function u(t,n=``,r=null){e.editId=r,e.selection=t,x(`#reader-selected-quote`).textContent=t.quote,x(`#reader-note-text`).value=n,x(`#reader-note-error`).textContent=``,x(`#reader-note-error`).dataset.kind=``,x(`#reader-note-title`).textContent=r&&n?`修改想法`:`写想法`,x(`#reader-delete-note`).hidden=!r,w(`reader-notes-dialog`),o(),p(`reader-note-dialog`),(!r||!d.matches)&&requestAnimationFrame(()=>x(`#reader-note-text`).focus())}function f(e){u(F(e),M(e)?``:e.comment,e.id)}async function m({anchor:n,comment:o,editId:s}){try{let{data:c,error:l}=await t.auth.getSession();if(l||!c.session)return`登录状态已失效，请刷新页面后重试`;e.session=c.session;let u=new AbortController,d=window.setTimeout(()=>u.abort(),15e3);try{let t=await k({base:{versionId:r.id,authorId:e.session.user.id,authorName:a(i.display_name,i.role),category:`其他`,severity:`疑问`,comment:o||`（仅划线）`},anchor:n,kind:o?`review`:`highlight`,editId:s,signal:u.signal});return t.error?g(t.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(d)}}catch(e){return g(e,`网络连接异常，请稍后重试`)}}async function h(e){let{error:n}=await t.from(`annotations`).delete().eq(`id`,e.id);if(n){E(`删除失败：${g(n)}`,`error`);return}await s(),E(`已删除`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await m({anchor:F(e),comment:M(e)?``:e.comment,editId:null});if(t)return E(`恢复失败：${t}`,`error`);await s(),E(`已恢复`,`success`)}}})}async function _(){let t=e.selection;if(!t)return;let n=x(`#reader-quick-mark`);n.disabled=!0;let r=await m({anchor:t,comment:``,editId:null});if(n.disabled=!1,r)return E(`划线失败：${r}`,`error`);e.selection=null,window.getSelection()?.removeAllRanges(),o(),await s();let i=[...e.annotations].reverse().find(e=>e.block_id===t.blockId&&e.quote===t.quote&&e.chapter_id===t.chapterId);E(`已划线`,`success`,i?{action:{label:`写想法`,run:()=>f(i)}}:{})}function v(){l(),p(`reader-notes-dialog`)}return x(`#reader-quick-mark`).addEventListener(`click`,_),x(`#reader-mark-selection`).addEventListener(`click`,()=>{e.selection&&u(e.selection,``,null)}),x(`#reader-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=x(`#reader-note-error`),r=x(`#reader-save-note`);if(!e.selection){n.dataset.kind=`error`,n.textContent=`刚才选中的文字位置变了，关掉重选一下就好。`;return}r.disabled=!0,r.textContent=`保存中…`,n.dataset.kind=``,n.textContent=``;let i=await m({anchor:e.selection,comment:x(`#reader-note-text`).value.trim(),editId:e.editId});if(r.disabled=!1,r.textContent=`保存`,i){n.dataset.kind=`error`,n.textContent=`保存失败：${i}`;return}let a=!!e.editId;w(`reader-note-dialog`),e.selection=null,e.editId=null,window.getSelection()?.removeAllRanges(),await s(),E(a?`已更新`:`已保存`,`success`)}),x(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&x(`#reader-note-form`).requestSubmit()}),x(`#reader-delete-note`).addEventListener(`click`,()=>{let t=e.annotations.find(t=>t.id===e.editId);w(`reader-note-dialog`),t&&h(t)}),x(`#reader-open-notes`).addEventListener(`click`,v),x(`#reader-finish-notes`).addEventListener(`click`,v),x(`#reader-notes-list`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,r=t.target.closest(`[data-note-id]`),i=e.annotations.find(e=>e.id===r?.dataset.noteId);if(!(!n||!i)){if(n===`delete`)return h(i);if(n===`edit`)return f(i);w(`reader-notes-dialog`),c(i)}}),x(`#reader-share-notes`).addEventListener(`click`,()=>p(`reader-share-dialog`)),x(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(e.notesShared||e.annotations.length===0)return;let n=x(`#reader-confirm-share`);n.disabled=!0,n.textContent=`发送中…`;let{error:i}=await t.from(`reader_note_shares`).insert({version_id:r.id,user_id:e.session.user.id});if(n.disabled=!1,n.textContent=`发给作者`,i){x(`#reader-share-copy`).textContent=`没能发出去：${g(i)}`;return}e.notesShared=!0,w(`reader-share-dialog`),l(),E(`已发给作者`,`success`)}),{render:l,openList:v,openEditorForNote:f}}function re(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function I({app:a,session:l,member:d,version:y,chapters:b,availableBooks:T=[],onFatal:O}){let k=f(),F={session:l,chapters:b,chapter:b[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function I(){let[e,n]=await Promise.all([t.from(`annotations`).select(`*`).eq(`version_id`,y.id).eq(`author_id`,l.user.id).order(`created_at`),t.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,y.id).eq(`user_id`,l.user.id).maybeSingle()]);return e.error?O(`笔记没加载出来`,g(e.error)):n.error?O(`阅读状态没加载出来`,g(n.error)):(F.annotations=e.data||[],F.notesShared=!!n.data,!0)}let[ie,L]=await Promise.all([I(),_(y.id,l.user.id)]);if(!ie)return{dispose:()=>k.dispose()};F.progress=L.progress,F.visited=L.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let R=y.book?.title||`未命名作品`;C(`《${R}》`),a.innerHTML=P({bookTitle:R,hasProgress:!!F.progress,maskedUserEmail:re(l.user?.email),availableBooks:T});function z(){let e=x(`#reader-book-menu`);!e||e.hidden||(e.hidden=!0,x(`#reader-open-books`)?.setAttribute(`aria-expanded`,`false`))}function B(){clearTimeout(F.selectionHideTimer);let e=x(`#reader-selbar`);e&&(e.hidden=!0)}function ae(){clearTimeout(F.selectionHideTimer),F.selectionHideTimer=setTimeout(()=>{let e=x(`#reader-selbar`);e&&(e.hidden=!0),F.selection=null},220)}function V(){let e=x(`.r-progress i`);if(!e)return;let t=x(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${x(`#reader-finish`)&&!x(`#reader-finish`).hidden?1:0})`;return}let n=x(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${v((r-i)/a,0,1).toFixed(4)})`}function H({immediate:t=!1}={}){if(x(`#reader-page`)?.hidden||!F.chapter||!x(`#reader-manuscript`))return;clearTimeout(F.scrollTimer);let n=document.scrollingElement?.scrollTop??window.scrollY,r=x(`#reader-manuscript`),i=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],a=i[0]||null;for(let e of i)if(e.getBoundingClientRect().top<=120)a=e;else break;let o=Math.max(1,r.scrollHeight||1),s=v((n-(r.offsetTop||0))/o,0,1);F.progress={chapter:F.chapter.number,blockId:a?.dataset.blockId||null,blockOffset:a?.getBoundingClientRect().top??0,scrollY:n,ratio:s},e(y.id,l.user.id,F.progress,F.visited,{immediate:t})}function U(e=F.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=x(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function W(){return F.annotations.filter(e=>e.chapter_id===F.chapter.id)}function oe(){let e=r(F.chapter.content);e[0]?.type===`heading`&&e.shift(),F.blocks=e;let t=W();x(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=D(e,t,e=>M(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function se(){let e=x(`#reader-manuscript`);if(!e||S(e))return;let t=W();for(let e of F.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=D(e,t,e=>M(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function G(){let e=x(`#reader-chapter-grid`);if(!e||!F.chapter)return;let t=new Map;for(let e of F.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=F.chapters.map(e=>{let r=e.number===F.chapter.number,i=F.visited.has(e.number),a=r?`当前`:i?`已读`:`未读`,o=j(e),s=o.short.startsWith(`楔子`)?o.short:String(e.number).padStart(2,`0`),c=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${r?`current`:i?`read`:`unread`}" ${r?`aria-current="page"`:``} aria-label="${n(o.short)}，${a}${c?`，${c} 条笔记`:``}"><span>${n(s)}</span>${c?`<small>${c}</small>`:``}</button>`}).join(``)}function K(){F.visited.add(F.chapter.number);let e=j(F.chapter);x(`#reader-chapter-kicker`).textContent=e.label,x(`#reader-chapter-title`).textContent=e.name||e.label,oe();let t=F.chapters.findIndex(e=>e.id===F.chapter.id),n=F.chapters[t+1];x(`#reader-previous`).hidden=t<=0,x(`#reader-next-kicker`).textContent=n?`下一章`:`最后一章`,x(`#reader-next-label`).textContent=n?j(n).label:`读完全书`,x(`#reader-chapter-label`).textContent=A(F.chapter),x(`#reader-book-pos`).textContent=`${t+1}/${F.chapters.length}`,x(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，当前在${A(F.chapter)}，共 ${F.chapters.length} 章`),C(`${A(F.chapter)} · 《${R}》`),G(),B(),requestAnimationFrame(V)}let q=ne({state:F,version:y,member:d,onHideSelbar:B,onMarksChanged:async()=>{await I()&&(se(),q.render(),G())},onLocateNote:e=>{let t=F.chapters.find(t=>t.id===e.chapter_id);t&&(x(`#reader-intro`).hidden=!0,x(`#reader-finish`).hidden=!0,x(`#reader-page`).hidden=!1,x(`#reader-open-chapters`).hidden=!1,F.chapter=t,K(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}}),J=null;function Y(e){let t=x(`#reader-toggle-tts`);t&&(t.hidden=!e),e||J?.stop({hide:!0})}function X(t){let n=F.chapters.find(e=>e.number===t);n&&(x(`#reader-intro`).hidden=!0,x(`#reader-finish`).hidden=!0,x(`#reader-page`).hidden=!1,x(`#reader-open-chapters`).hidden=!1,Y(!0),F.chapter=n,J?.onChapterChanged(),F.visited.add(t),F.progress={chapter:t,blockId:null,blockOffset:0,scrollY:0,ratio:0},e(y.id,l.user.id,F.progress,F.visited,{immediate:!0}),K(),q.render(),window.scrollTo({top:0,behavior:`auto`}),x(`.r-bar`)?.classList.remove(`is-hidden`))}function Z(t){H({immediate:!0}),F.returnPoint=F.progress?{...F.progress}:null,w(`reader-chapters-dialog`),X(t),F.returnPoint&&F.returnPoint.chapter!==t&&E(`已跳到${A(F.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let t=F.returnPoint;if(!t)return;let n=F.chapters.find(e=>e.number===t.chapter);n&&(F.returnPoint=null,F.chapter=n,F.progress=t,e(y.id,l.user.id,t,F.visited,{immediate:!0}),x(`#reader-finish`).hidden=!0,x(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>U(t)))}},duration:6e3,onExpire:()=>{F.returnPoint=null}})}function Q(){if(document.querySelector(`dialog[open]`)||x(`#reader-page`)?.hidden)return;let e=x(`#reader-selbar`);if(!e)return;let t=N(x(`#reader-manuscript`));if(t.state!==`ok`)return ae();clearTimeout(F.selectionHideTimer),e.dataset.state=`ok`,F.selection={...t,chapterId:F.chapter.id},s(e,t.rect)}function $(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((F.overlapCursor.get(e)??-1)+1)%n.length;F.overlapCursor.set(e,t),r=n[t]}let i=F.annotations.find(e=>e.id===r);i&&q.openEditorForNote(i)}if(x(`#sign-out`).addEventListener(`click`,()=>t.auth.signOut()),x(`#reader-open-books`)?.addEventListener(`click`,()=>{let e=x(`#reader-book-menu`);if(!e)return;let t=e.hidden;e.hidden=!t,x(`#reader-open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),document.querySelectorAll(`[data-reader-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.readerSwitchBook;z(),w(`reader-chapters-dialog`),!(!t||t===y.book?.slug)&&(H({immediate:!0}),i(`reader`,l.user.id,t),window.location.href=o(window.location.href,{bookSlug:t,mode:`read`}))})}),k.on(document,`click`,e=>{e.target.closest(`.r-book-switch`)||z()}),k.on(document,`keydown`,e=>{e.key===`Escape`&&z(),!(e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||x(`#reader-page`)?.hidden)&&(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),X(F.chapter.number-1)):e.altKey&&e.key===`ArrowRight`&&(e.preventDefault(),x(`#reader-next`)?.click()))}),x(`#start-reading`).addEventListener(`click`,()=>{x(`#reader-intro`).hidden=!0,x(`#reader-page`).hidden=!1,x(`#reader-open-chapters`).hidden=!1,Y(!0);let e=F.chapters.find(e=>e.number===F.progress?.chapter);e&&(F.chapter=e),K(),requestAnimationFrame(()=>U())}),x(`#reader-previous`).addEventListener(`click`,()=>X(F.chapter.number-1)),x(`#reader-next`).addEventListener(`click`,()=>{let e=F.chapters.find(e=>e.number===F.chapter.number+1);e?X(e.number):(x(`#reader-page`).hidden=!0,x(`#reader-finish`).hidden=!1,Y(!1),B(),V(),window.scrollTo({top:0,behavior:`auto`}))}),x(`#reader-finish-chapters`).addEventListener(`click`,()=>{G(),p(`reader-chapters-dialog`)}),x(`#reader-open-chapters`).addEventListener(`click`,()=>{G(),x(`.r-bar`)?.classList.remove(`is-hidden`),p(`reader-chapters-dialog`),requestAnimationFrame(()=>x(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),x(`#reader-open-settings`).addEventListener(`click`,()=>p(`settings-dialog`)),x(`#reader-boss-toggle`)?.addEventListener(`click`,()=>c()),x(`#reader-manuscript`).addEventListener(`click`,$),x(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&$(e)}),x(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||x(`.r-bar`)?.classList.remove(`is-hidden`)}),m(x(`#reader-selbar`)),J=te({prefix:`reader-tts`,manuscriptSelector:`#reader-manuscript`,triggerButtonId:`reader-toggle-tts`,getBlocks:()=>F.blocks,getChapterTitle:()=>{let e=j(F.chapter);return e.name?`${e.label}，${e.name}`:e.label},hasNextChapter:()=>{let e=F.chapters.findIndex(e=>e.id===F.chapter.id);return e>=0&&e<F.chapters.length-1},onNextChapter:()=>{let e=F.chapters.findIndex(e=>e.id===F.chapter.id),t=F.chapters[e+1];t&&X(t.number)},scope:k,showToast:E}),x(`#reader-selbar-speak`)?.addEventListener(`click`,()=>{let e=F.selection?.blockId||null;B(),window.getSelection()?.removeAllRanges(),J.startFromBlock(e)}),x(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===F.chapter.number&&x(`#reader-finish`).hidden)return w(`reader-chapters-dialog`);if(n>Math.max(0,...F.visited)+1){F.pendingChapter=n;let e=F.chapters.find(e=>e.number===n),t=e?j(e).label:`第 ${n} 章`;x(`#reader-jump-copy`).textContent=`前面还有没读完的章节，直接看${t}可能会提前剧透。跳过去后也可以随时点提示回到这儿。`,w(`reader-chapters-dialog`),p(`reader-jump-dialog`);return}Z(n)}),x(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=F.pendingChapter;F.pendingChapter=null,w(`reader-jump-dialog`),e&&Z(e)}),u(),ee({onBeforeChange:()=>{x(`#reader-page`)?.hidden||H()},onAfterChange:()=>{x(`#reader-page`)?.hidden||U()}}),h(),k.on(document,`selectionchange`,()=>{clearTimeout(F.selectionTimer),F.selectionTimer=setTimeout(Q,90)}),k.on(window,`scroll`,()=>{V();let e=x(`.r-bar`);if(e&&!x(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<F.lastScrollY-4?e.classList.remove(`is-hidden`):t>F.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),F.lastScrollY=t}let t=x(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Q),x(`#reader-page`)?.hidden||(clearTimeout(F.scrollTimer),F.scrollTimer=setTimeout(()=>H(),240))},{passive:!0}),k.on(window,`resize`,()=>{let e=x(`#reader-selbar`);e&&!e.hidden&&Q()}),k.on(window,`pagehide`,()=>H({immediate:!0})),k.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&H({immediate:!0})}),k.addCleanup(()=>{clearTimeout(F.scrollTimer),clearTimeout(F.selectionTimer),clearTimeout(F.selectionHideTimer)}),F.progress){let e=F.chapters.find(e=>e.number===F.progress.chapter);e&&(F.chapter=e),x(`#reader-intro`).hidden=!0,x(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>U())}return q.render(),G(),{dispose:()=>k.dispose()}}export{I as mountReader};