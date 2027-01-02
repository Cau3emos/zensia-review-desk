import{A as e,D as t,I as n,N as r,O as i,_ as a,a as o,c as s,d as c,f as l,g as u,h as d,j as f,k as p,l as m,m as h,n as g,p as _,s as v,t as y,u as b,v as x,w as S,x as C,y as w}from"./index-DN5N6IVZ.js";import{d as T,i as E,o as D,s as O,t as k,u as A}from"./annotations-DYe5i5Kx.js";function j({shouldHold:e,scope:t}={}){let n=null,r=!1;async function i(){if(!n)return;let e=n;n=null;try{await e.release?.()}catch{}}async function a(){let t=typeof navigator<`u`?navigator:null,a=typeof document<`u`?document:null;if(!(!t?.wakeLock?.request||!a)){if(!(e?.()&&a.visibilityState===`visible`)){await i();return}if(!(n||r)){r=!0;try{let r=await t.wakeLock.request(`screen`);r.addEventListener?.(`release`,()=>{n===r&&(n=null)}),e?.()&&a.visibilityState===`visible`?n=r:await r.release?.().catch?.(()=>{})}catch{}finally{r=!1}}}}return typeof document<`u`&&t?.on&&t.on(document,`visibilitychange`,()=>{a()}),t?.addCleanup?.(()=>{i()}),{sync:a,release:i}}function M({bookTitle:e,hasProgress:t,maskedUserEmail:n,availableBooks:r=[]}){let i=f(e),o=r.length>1,s=o?r.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-reader-switch-book="${f(e.slug)}" class="r-book-item${e.active?` is-active`:``}">
        <span class="r-book-item__seal" aria-hidden="true">${f(Array.from(e.title)[0]||`书`)}</span>
        <strong>《${f(e.title)}》</strong>
        <span class="r-book-item__mark">${e.active?_(`check`):``}</span>
      </button>`).join(``):``,c=o?`<nav class="r-shelf" aria-label="切换作品">${r.map(e=>`<button type="button" data-reader-switch-book="${f(e.slug)}" aria-current="${e.active?`true`:`false`}" class="r-shelf__btn${e.active?` is-active`:``}">《${f(e.title)}》</button>`).join(``)}</nav>`:``,l=o?`
      <div class="r-book-switch">
        <button id="reader-open-books" class="r-bar__title-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="reader-book-menu" title="切换作品">
          <strong>《${i}》</strong>${_(`chevronDown`)}
        </button>
        <div id="reader-book-menu" class="r-book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="r-book-pop__head">书架</p>
          ${s}
        </div>
      </div>`:`<strong class="r-bar__title">《${i}》</strong>`;return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${t?``:`hidden`}>${_(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          ${l}
          <div class="r-bar__actions">
            <button id="reader-quick-theme" class="icon-button" type="button" data-quick-theme aria-label="切换夜间模式" title="切换夜间模式">${_(`moon`)}</button>
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${_(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${_(`mark`)}<span>笔记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${c}
        ${a(e)}
        <h1>《${i}》</h1>
        <ol class="r-rules">
          <li>按平时的节奏读就好，读到哪都会自动记下。</li>
          <li>选中文字可随时划线、记想法，发给作者前只有你自己能看到。</li>
          <li>这是未公开的试读稿，读完前先别查资料，也先别和人聊起情节。</li>
        </ol>
        <button id="start-reading" class="button button--accent button--lg" type="button">${t?`继续阅读`:`开始阅读`}</button>
      </section>

      <section id="reader-page" class="r-page" hidden>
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
            ${_(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${_(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${a(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">随时可以翻看或补充笔记，准备好了再发给作者。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${_(`mark`)}<span>查看我的笔记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${_(`list`)}<span>回到目录</span></button>
        </div>
        ${o?`<div class="r-finish__shelf"><p class="r-finish__shelf-label">读其他作品</p>${c}</div>`:``}
      </section>

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${_(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${_(`note`)}<span>写想法</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${_(`close`)}</button></header>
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
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的笔记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${_(`close`)}</button></header>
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
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${_(`close`)}</button></header>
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

      ${g(`<footer class="sheet-foot"><span>${f(n)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${w}
    </div>`}function N(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function P({state:t,version:r,member:i,onHideSelbar:a,onMarksChanged:s,onLocateNote:c}){function l(){let e=o(`#reader-notes-list`);if(!e)return;let n=t.annotations.length,r=o(`#reader-note-count`);r&&(r.hidden=n===0,r.textContent=String(n));let i=o(`#reader-open-notes`);i?.setAttribute(`aria-label`,`我的笔记，${n} 条${t.notesShared?`，已发给作者`:``}`),i?.toggleAttribute(`data-shared`,t.notesShared),o(`#reader-notes-sub`).textContent=n?`共 ${n} 条 · ${t.notesShared?`作者已可见`:`仅自己可见`}`:`仅自己可见`;let a=new Map(t.chapters.map((e,t)=>[e.id,t])),s=new Map,c=[...t.annotations].sort((e,t)=>(a.get(e.chapter_id)??0)-(a.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of c)s.has(e.chapter_id)||s.set(e.chapter_id,[]),s.get(e.chapter_id).push(e);e.innerHTML=[...s.entries()].map(([e,n])=>{let r=t.chapters.find(t=>t.id===e);return`<section class="r-notes__group">
        <h3>${r?f(D(r)):`其他章节`}</h3>
        ${n.map(e=>{let t=E(e)?``:`<p>${f(e.comment)}</p>`;return`<article class="r-note" data-note-id="${f(e.id)}">
            <blockquote class="quote">${f(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">看原文</button><button type="button" data-reader-note-action="edit">${t?`修改`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${_(`mark`)}<p>还没有笔记</p><p class="empty__sub">读到有感触的地方，选中文字就能划线或记下想法。</p></div>`;let l=o(`#reader-share-notes`),u=o(`#reader-share-status`);l.disabled=t.notesShared||n===0,l.innerHTML=t.notesShared?`${_(`check`)}<span>已发给作者</span>`:`发给作者`,u.textContent=t.notesShared?`作者已经能看到你的笔记了，后续添改也会自动更新。`:`读完后可以发给作者，发过之后也随时能改。`}function u(e,n=``,r=null){t.editId=r,t.selection=e,o(`#reader-selected-quote`).textContent=e.quote,o(`#reader-note-text`).value=n,o(`#reader-note-error`).textContent=``,o(`#reader-note-error`).dataset.kind=``,o(`#reader-note-title`).textContent=r&&n?`修改想法`:`写想法`,o(`#reader-delete-note`).hidden=!r,m(`reader-notes-dialog`),a(),d(`reader-note-dialog`),(!r||!b.matches)&&requestAnimationFrame(()=>o(`#reader-note-text`).focus())}function p(e){u(N(e),E(e)?``:e.comment,e.id)}async function h({anchor:a,comment:o,editId:s}){try{let{data:c,error:l}=await n.auth.getSession();if(l||!c.session)return`登录状态已失效，请刷新页面后重试`;t.session=c.session;let u=new AbortController,d=window.setTimeout(()=>u.abort(),15e3);try{let n=await k({base:{versionId:r.id,authorId:t.session.user.id,authorName:C(i.display_name,i.role),category:`其他`,severity:`疑问`,comment:o||`（仅划线）`},anchor:a,kind:o?`review`:`highlight`,editId:s,signal:u.signal});return n.error?e(n.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(d)}}catch(t){return e(t,`网络连接异常，请稍后重试`)}}async function g(t){let{error:r}=await n.from(`annotations`).delete().eq(`id`,t.id);if(r){x(`删除失败：${e(r)}`,`error`);return}await s(),x(`已删除`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await h({anchor:N(t),comment:E(t)?``:t.comment,editId:null});if(e)return x(`恢复失败：${e}`,`error`);await s(),x(`已恢复`,`success`)}}})}async function v(){let e=t.selection;if(!e)return;let n=o(`#reader-quick-mark`);n.disabled=!0;let r=await h({anchor:e,comment:``,editId:null});if(n.disabled=!1,r)return x(`划线失败：${r}`,`error`);t.selection=null,window.getSelection()?.removeAllRanges(),a(),await s();let i=[...t.annotations].reverse().find(t=>t.block_id===e.blockId&&t.quote===e.quote&&t.chapter_id===e.chapterId);x(`已划线`,`success`,i?{action:{label:`写想法`,run:()=>p(i)}}:{})}function y(){l(),d(`reader-notes-dialog`)}return o(`#reader-quick-mark`).addEventListener(`click`,v),o(`#reader-mark-selection`).addEventListener(`click`,()=>{t.selection&&u(t.selection,``,null)}),o(`#reader-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=o(`#reader-note-error`),r=o(`#reader-save-note`);if(!t.selection){n.dataset.kind=`error`,n.textContent=`刚才选中的文字位置变了，关掉重选一下就好。`;return}r.disabled=!0,r.textContent=`保存中…`,n.dataset.kind=``,n.textContent=``;let i=await h({anchor:t.selection,comment:o(`#reader-note-text`).value.trim(),editId:t.editId});if(r.disabled=!1,r.textContent=`保存`,i){n.dataset.kind=`error`,n.textContent=`保存失败：${i}`;return}let a=!!t.editId;m(`reader-note-dialog`),t.selection=null,t.editId=null,window.getSelection()?.removeAllRanges(),await s(),x(a?`已更新`:`已保存`,`success`)}),o(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&o(`#reader-note-form`).requestSubmit()}),o(`#reader-delete-note`).addEventListener(`click`,()=>{let e=t.annotations.find(e=>e.id===t.editId);m(`reader-note-dialog`),e&&g(e)}),o(`#reader-open-notes`).addEventListener(`click`,y),o(`#reader-finish-notes`).addEventListener(`click`,y),o(`#reader-notes-list`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,r=e.target.closest(`[data-note-id]`),i=t.annotations.find(e=>e.id===r?.dataset.noteId);if(!(!n||!i)){if(n===`delete`)return g(i);if(n===`edit`)return p(i);m(`reader-notes-dialog`),c(i)}}),o(`#reader-share-notes`).addEventListener(`click`,()=>d(`reader-share-dialog`)),o(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(t.notesShared||t.annotations.length===0)return;let i=o(`#reader-confirm-share`);i.disabled=!0,i.textContent=`发送中…`;let{error:a}=await n.from(`reader_note_shares`).insert({version_id:r.id,user_id:t.session.user.id});if(i.disabled=!1,i.textContent=`发给作者`,a){o(`#reader-share-copy`).textContent=`没能发出去：${e(a)}`;return}t.notesShared=!0,m(`reader-share-dialog`),l(),x(`已发给作者`,`success`)}),{render:l,openList:y,openEditorForNote:p}}function ee(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function F({app:a,session:g,member:_,version:b,chapters:C,availableBooks:w=[],onFatal:k}){let N=c(),F={session:g,chapters:C,chapter:C[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function I(){let[t,r]=await Promise.all([n.from(`annotations`).select(`*`).eq(`version_id`,b.id).eq(`author_id`,g.user.id).order(`created_at`),n.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,b.id).eq(`user_id`,g.user.id).maybeSingle()]);return t.error?k(`笔记没加载出来`,e(t.error)):r.error?k(`阅读状态没加载出来`,e(r.error)):(F.annotations=t.data||[],F.notesShared=!!r.data,!0)}let[te,L]=await Promise.all([I(),i(b.id,g.user.id)]);if(!te)return{dispose:()=>N.dispose()};F.progress=L.progress,F.visited=L.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let R=b.book?.title||`未命名作品`;document.title=`《${R}》`,a.innerHTML=M({bookTitle:R,hasProgress:!!F.progress,maskedUserEmail:ee(g.user?.email),availableBooks:w});function z(){let e=o(`#reader-book-menu`);!e||e.hidden||(e.hidden=!0,o(`#reader-open-books`)?.setAttribute(`aria-expanded`,`false`))}function B(){clearTimeout(F.selectionHideTimer);let e=o(`#reader-selbar`);e&&(e.hidden=!0)}function ne(){clearTimeout(F.selectionHideTimer),F.selectionHideTimer=setTimeout(()=>{let e=o(`#reader-selbar`);e&&(e.hidden=!0),F.selection=null},220)}function V(){let e=o(`.r-progress i`);if(!e)return;let t=o(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${o(`#reader-finish`)&&!o(`#reader-finish`).hidden?1:0})`;return}let n=o(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${s((r-i)/a,0,1).toFixed(4)})`}function H({immediate:e=!1}={}){if(o(`#reader-page`)?.hidden||!F.chapter||!o(`#reader-manuscript`))return;clearTimeout(F.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,n=o(`#reader-manuscript`),r=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],i=r[0]||null;for(let e of r)if(e.getBoundingClientRect().top<=120)i=e;else break;let a=Math.max(1,n.scrollHeight||1),c=s((t-(n.offsetTop||0))/a,0,1);F.progress={chapter:F.chapter.number,blockId:i?.dataset.blockId||null,blockOffset:i?.getBoundingClientRect().top??0,scrollY:t,ratio:c},p(b.id,g.user.id,F.progress,F.visited,{immediate:e})}function U(e=F.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=o(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function W(){return F.annotations.filter(e=>e.chapter_id===F.chapter.id)}function re(){let e=r(F.chapter.content);e[0]?.type===`heading`&&e.shift(),F.blocks=e;let t=W();o(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=T(e,t,e=>E(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function ie(){let e=o(`#reader-manuscript`);if(!e||l(e))return;let t=W();for(let e of F.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=T(e,t,e=>E(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function G(){let e=o(`#reader-chapter-grid`);if(!e||!F.chapter)return;let t=new Map;for(let e of F.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=F.chapters.map(e=>{let n=e.number===F.chapter.number,r=F.visited.has(e.number),i=n?`当前`:r?`已读`:`未读`,a=O(e),o=a.short.startsWith(`楔子`)?a.short:String(e.number).padStart(2,`0`),s=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${n?`current`:r?`read`:`unread`}" ${n?`aria-current="page"`:``} aria-label="${f(a.short)}，${i}${s?`，${s} 条笔记`:``}"><span>${f(o)}</span>${s?`<small>${s}</small>`:``}</button>`}).join(``)}function K(){F.visited.add(F.chapter.number);let e=O(F.chapter);o(`#reader-chapter-kicker`).textContent=e.label,o(`#reader-chapter-title`).textContent=e.name||e.label,re();let t=F.chapters.findIndex(e=>e.id===F.chapter.id),n=F.chapters[t+1];o(`#reader-previous`).hidden=t<=0,o(`#reader-next-kicker`).textContent=n?`下一章`:`最后一章`,o(`#reader-next-label`).textContent=n?O(n).label:`读完全书`,o(`#reader-chapter-label`).textContent=D(F.chapter),o(`#reader-book-pos`).textContent=`${t+1}/${F.chapters.length}`,o(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，当前在${D(F.chapter)}，共 ${F.chapters.length} 章`),document.title=`${D(F.chapter)} · 《${R}》`,G(),B(),requestAnimationFrame(V)}let q=P({state:F,version:b,member:_,onHideSelbar:B,onMarksChanged:async()=>{await I()&&(ie(),q.render(),G())},onLocateNote:e=>{let t=F.chapters.find(t=>t.id===e.chapter_id);t&&(o(`#reader-intro`).hidden=!0,o(`#reader-finish`).hidden=!0,o(`#reader-page`).hidden=!1,o(`#reader-open-chapters`).hidden=!1,F.chapter=t,K(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}}),J=j({shouldHold:()=>!!(o(`#reader-page`)&&!o(`#reader-page`).hidden),scope:N});function Y(){J.sync()}function X(e){let t=F.chapters.find(t=>t.number===e);t&&(o(`#reader-intro`).hidden=!0,o(`#reader-finish`).hidden=!0,o(`#reader-page`).hidden=!1,o(`#reader-open-chapters`).hidden=!1,Y(),F.chapter=t,F.visited.add(e),F.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},p(b.id,g.user.id,F.progress,F.visited,{immediate:!0}),K(),q.render(),window.scrollTo({top:0,behavior:`auto`}),o(`.r-bar`)?.classList.remove(`is-hidden`))}function Z(e){H({immediate:!0}),F.returnPoint=F.progress?{...F.progress}:null,m(`reader-chapters-dialog`),X(e),F.returnPoint&&F.returnPoint.chapter!==e&&x(`已跳到${D(F.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=F.returnPoint;if(!e)return;let t=F.chapters.find(t=>t.number===e.chapter);t&&(F.returnPoint=null,F.chapter=t,F.progress=e,p(b.id,g.user.id,e,F.visited,{immediate:!0}),o(`#reader-finish`).hidden=!0,o(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>U(e)))}},duration:6e3,onExpire:()=>{F.returnPoint=null}})}function Q(){if(document.querySelector(`dialog[open]`)||o(`#reader-page`)?.hidden)return;let e=o(`#reader-selbar`);if(!e)return;let t=A(o(`#reader-manuscript`));if(t.state!==`ok`)return ne();clearTimeout(F.selectionHideTimer),e.dataset.state=`ok`,F.selection={...t,chapterId:F.chapter.id},u(e,t.rect)}function $(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((F.overlapCursor.get(e)??-1)+1)%n.length;F.overlapCursor.set(e,t),r=n[t]}let i=F.annotations.find(e=>e.id===r);i&&q.openEditorForNote(i)}if(o(`#sign-out`).addEventListener(`click`,()=>n.auth.signOut()),o(`#reader-open-books`)?.addEventListener(`click`,()=>{let e=o(`#reader-book-menu`);if(!e)return;let t=e.hidden;e.hidden=!t,o(`#reader-open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),document.querySelectorAll(`[data-reader-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.readerSwitchBook;z(),m(`reader-chapters-dialog`),!(!n||n===b.book?.slug)&&(H({immediate:!0}),t(`reader`,g.user.id,n),window.location.href=S(window.location.href,{bookSlug:n,mode:`read`}))})}),N.on(document,`click`,e=>{e.target.closest(`.r-book-switch`)||z()}),N.on(document,`keydown`,e=>{e.key===`Escape`&&z(),!(e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||o(`#reader-page`)?.hidden)&&(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),X(F.chapter.number-1)):e.altKey&&e.key===`ArrowRight`&&(e.preventDefault(),o(`#reader-next`)?.click()))}),o(`#start-reading`).addEventListener(`click`,()=>{o(`#reader-intro`).hidden=!0,o(`#reader-page`).hidden=!1,o(`#reader-open-chapters`).hidden=!1,Y(!0);let e=F.chapters.find(e=>e.number===F.progress?.chapter);e&&(F.chapter=e),K(),requestAnimationFrame(()=>U())}),o(`#reader-previous`).addEventListener(`click`,()=>X(F.chapter.number-1)),o(`#reader-next`).addEventListener(`click`,()=>{let e=F.chapters.find(e=>e.number===F.chapter.number+1);e?X(e.number):(o(`#reader-page`).hidden=!0,o(`#reader-finish`).hidden=!1,Y(!1),B(),V(),window.scrollTo({top:0,behavior:`auto`}))}),o(`#reader-finish-chapters`).addEventListener(`click`,()=>{G(),d(`reader-chapters-dialog`)}),o(`#reader-open-chapters`).addEventListener(`click`,()=>{G(),o(`.r-bar`)?.classList.remove(`is-hidden`),d(`reader-chapters-dialog`),requestAnimationFrame(()=>o(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),o(`#reader-open-settings`).addEventListener(`click`,()=>d(`settings-dialog`)),o(`#reader-manuscript`).addEventListener(`click`,$),o(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&$(e)}),o(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||o(`.r-bar`)?.classList.remove(`is-hidden`)}),h(o(`#reader-selbar`)),o(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===F.chapter.number&&o(`#reader-finish`).hidden)return m(`reader-chapters-dialog`);if(n>Math.max(0,...F.visited)+1){F.pendingChapter=n;let e=F.chapters.find(e=>e.number===n),t=e?O(e).label:`第 ${n} 章`;o(`#reader-jump-copy`).textContent=`前面还有没读完的章节，直接看${t}可能会提前剧透。跳过去后也可以随时点提示回到这儿。`,m(`reader-chapters-dialog`),d(`reader-jump-dialog`);return}Z(n)}),o(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=F.pendingChapter;F.pendingChapter=null,m(`reader-jump-dialog`),e&&Z(e)}),v(),y({onBeforeChange:()=>{o(`#reader-page`)?.hidden||H()},onAfterChange:()=>{o(`#reader-page`)?.hidden||U()}}),N.on(document,`selectionchange`,()=>{clearTimeout(F.selectionTimer),F.selectionTimer=setTimeout(Q,90)}),N.on(window,`scroll`,()=>{V();let e=o(`.r-bar`);if(e&&!o(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<F.lastScrollY-4?e.classList.remove(`is-hidden`):t>F.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),F.lastScrollY=t}let t=o(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Q),o(`#reader-page`)?.hidden||(clearTimeout(F.scrollTimer),F.scrollTimer=setTimeout(()=>H(),240))},{passive:!0}),N.on(window,`resize`,()=>{let e=o(`#reader-selbar`);e&&!e.hidden&&Q()}),N.on(window,`pagehide`,()=>H({immediate:!0})),N.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&H({immediate:!0})}),N.addCleanup(()=>{clearTimeout(F.scrollTimer),clearTimeout(F.selectionTimer),clearTimeout(F.selectionHideTimer)}),F.progress){let e=F.chapters.find(e=>e.number===F.progress.chapter);e&&(F.chapter=e),o(`#reader-intro`).hidden=!0,o(`#reader-page`).hidden=!1,K(),J.sync(),requestAnimationFrame(()=>U())}return q.render(),G(),{dispose:()=>N.dispose()}}export{F as mountReader};