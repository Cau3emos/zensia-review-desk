import{A as e,D as t,F as n,L as r,M as i,N as a,P as o,S as s,_ as c,a as l,b as u,c as d,d as f,f as p,g as m,h,i as g,j as _,m as v,n as y,p as b,r as x,t as ee,u as te,v as S,w as C,x as w,y as ne}from"./index-W_kMFyMG.js";import{a as re,c as T,d as E,f as D,i as O,n as k,r as A,s as j,t as M}from"./annotations-UsjRlmvH.js";function ie({bookTitle:e,hasProgress:t,maskedUserEmail:n,availableBooks:r=[]}){let i=o(e),a=r.length>1,c=a?r.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-reader-switch-book="${o(e.slug)}" class="r-book-item${e.active?` is-active`:``}">
        <span class="r-book-item__seal" aria-hidden="true">${o(Array.from(e.title)[0]||`书`)}</span>
        <strong>《${o(e.title)}》</strong>
        <span class="r-book-item__mark">${e.active?m(`check`):``}</span>
      </button>`).join(``):``,l=a?`<nav class="r-shelf" aria-label="切换作品">${r.map(e=>`<button type="button" data-reader-switch-book="${o(e.slug)}" aria-current="${e.active?`true`:`false`}" class="r-shelf__btn${e.active?` is-active`:``}">《${o(e.title)}》</button>`).join(``)}</nav>`:``,d=a?`
      <div class="r-book-switch stealth-hide">
        <button id="reader-open-books" class="r-bar__title-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="reader-book-menu" title="切换作品">
          <strong>《${i}》</strong>${m(`chevronDown`)}
        </button>
        <div id="reader-book-menu" class="r-book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="r-book-pop__head">书架</p>
          ${c}
        </div>
      </div>`:`<strong class="r-bar__title stealth-hide">《${i}》</strong>`;return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${t?``:`hidden`}>${m(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          ${d}
          <strong class="r-bar__title stealth-only" data-stealth-brand-name>Antigravity</strong>
          <div class="r-bar__actions">
            <button id="reader-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
            <button id="reader-toggle-tts" class="icon-button" type="button" aria-pressed="false" aria-label="朗读本章" title="朗读本章" ${t?``:`hidden`}>${m(`headphones`)}</button>
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${m(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${m(`mark`)}<span>笔记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${l}
        ${u(e)}
        <h1>《${i}》</h1>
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
            ${m(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${m(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${u(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">随时可以翻看或补充笔记，准备好了再发给作者。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${m(`mark`)}<span>查看我的笔记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${m(`list`)}<span>回到目录</span></button>
        </div>
        ${a?`<div class="r-finish__shelf"><p class="r-finish__shelf-label">读其他作品</p>${l}</div>`:``}
      </section>

      ${O(`reader-tts`)}

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${m(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${m(`note`)}<span>写想法</span></button>
        <button id="reader-selbar-speak" type="button" data-for="ok">${m(`headphones`)}<span>朗读</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${m(`close`)}</button></header>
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
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的笔记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${m(`close`)}</button></header>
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
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${m(`close`)}</button></header>
          ${a?`<div class="r-chapters-shelf"><span class="r-chapters-shelf__label">切换作品</span>${l}</div>`:``}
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

      ${y(`<footer class="sheet-foot"><span>${o(n)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${s}
    </div>`}function N(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function ae({state:e,version:t,member:n,onHideSelbar:i,onMarksChanged:s,onLocateNote:c}){function l(){let t=d(`#reader-notes-list`);if(!t)return;let n=e.annotations.length,r=d(`#reader-note-count`);r&&(r.hidden=n===0,r.textContent=String(n));let i=d(`#reader-open-notes`);i?.setAttribute(`aria-label`,`我的笔记，${n} 条${e.notesShared?`，已发给作者`:``}`),i?.toggleAttribute(`data-shared`,e.notesShared),d(`#reader-notes-sub`).textContent=n?`共 ${n} 条 · ${e.notesShared?`作者已可见`:`仅自己可见`}`:`仅自己可见`;let a=new Map(e.chapters.map((e,t)=>[e.id,t])),s=new Map,c=[...e.annotations].sort((e,t)=>(a.get(e.chapter_id)??0)-(a.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of c)s.has(e.chapter_id)||s.set(e.chapter_id,[]),s.get(e.chapter_id).push(e);t.innerHTML=[...s.entries()].map(([t,n])=>{let r=e.chapters.find(e=>e.id===t);return`<section class="r-notes__group">
        <h3>${r?o(j(r)):`其他章节`}</h3>
        ${n.map(e=>{let t=M(e)?``:`<p>${o(e.comment)}</p>`;return`<article class="r-note" data-note-id="${o(e.id)}">
            <blockquote class="quote">${o(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">看原文</button><button type="button" data-reader-note-action="edit">${t?`修改`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${m(`mark`)}<p>还没有笔记</p><p class="empty__sub">读到有感触的地方，选中文字就能划线或记下想法。</p></div>`;let l=d(`#reader-share-notes`),u=d(`#reader-share-status`);l.disabled=e.notesShared||n===0,l.innerHTML=e.notesShared?`${m(`check`)}<span>已发给作者</span>`:`发给作者`,u.textContent=e.notesShared?`作者已经能看到你的笔记了，后续添改也会自动更新。`:`读完后可以发给作者，发过之后也随时能改。`}function u(t,n=``,r=null){e.editId=r,e.selection=t,d(`#reader-selected-quote`).textContent=t.quote,d(`#reader-note-text`).value=n,d(`#reader-note-error`).textContent=``,d(`#reader-note-error`).dataset.kind=``,d(`#reader-note-title`).textContent=r&&n?`修改想法`:`写想法`,d(`#reader-delete-note`).hidden=!r,p(`reader-notes-dialog`),i(),S(`reader-note-dialog`),(!r||!b.matches)&&requestAnimationFrame(()=>d(`#reader-note-text`).focus())}function f(e){u(N(e),M(e)?``:e.comment,e.id)}async function h({anchor:i,comment:o,editId:s}){try{let{data:c,error:l}=await r.auth.getSession();if(l||!c.session)return`登录状态已失效，请刷新页面后重试`;e.session=c.session;let u=new AbortController,d=window.setTimeout(()=>u.abort(),15e3);try{let r=await k({base:{versionId:t.id,authorId:e.session.user.id,authorName:C(n.display_name,n.role),category:`其他`,severity:`疑问`,comment:o||`（仅划线）`},anchor:i,kind:o?`review`:`highlight`,editId:s,signal:u.signal});return r.error?a(r.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(d)}}catch(e){return a(e,`网络连接异常，请稍后重试`)}}async function g(e){let{error:t}=await r.from(`annotations`).delete().eq(`id`,e.id);if(t){w(`删除失败：${a(t)}`,`error`);return}await s(),w(`已删除`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await h({anchor:N(e),comment:M(e)?``:e.comment,editId:null});if(t)return w(`恢复失败：${t}`,`error`);await s(),w(`已恢复`,`success`)}}})}async function _(){let t=e.selection;if(!t)return;let n=d(`#reader-quick-mark`);n.disabled=!0;let r=await h({anchor:t,comment:``,editId:null});if(n.disabled=!1,r)return w(`划线失败：${r}`,`error`);e.selection=null,window.getSelection()?.removeAllRanges(),i(),await s();let a=[...e.annotations].reverse().find(e=>e.block_id===t.blockId&&e.quote===t.quote&&e.chapter_id===t.chapterId);w(`已划线`,`success`,a?{action:{label:`写想法`,run:()=>f(a)}}:{})}function v(){l(),S(`reader-notes-dialog`)}return d(`#reader-quick-mark`).addEventListener(`click`,_),d(`#reader-mark-selection`).addEventListener(`click`,()=>{e.selection&&u(e.selection,``,null)}),d(`#reader-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=d(`#reader-note-error`),r=d(`#reader-save-note`);if(!e.selection){n.dataset.kind=`error`,n.textContent=`刚才选中的文字位置变了，关掉重选一下就好。`;return}r.disabled=!0,r.textContent=`保存中…`,n.dataset.kind=``,n.textContent=``;let i=await h({anchor:e.selection,comment:d(`#reader-note-text`).value.trim(),editId:e.editId});if(r.disabled=!1,r.textContent=`保存`,i){n.dataset.kind=`error`,n.textContent=`保存失败：${i}`;return}let a=!!e.editId;p(`reader-note-dialog`),e.selection=null,e.editId=null,window.getSelection()?.removeAllRanges(),await s(),w(a?`已更新`:`已保存`,`success`)}),d(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&d(`#reader-note-form`).requestSubmit()}),d(`#reader-delete-note`).addEventListener(`click`,()=>{let t=e.annotations.find(t=>t.id===e.editId);p(`reader-note-dialog`),t&&g(t)}),d(`#reader-open-notes`).addEventListener(`click`,v),d(`#reader-finish-notes`).addEventListener(`click`,v),d(`#reader-notes-list`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,r=t.target.closest(`[data-note-id]`),i=e.annotations.find(e=>e.id===r?.dataset.noteId);if(!(!n||!i)){if(n===`delete`)return g(i);if(n===`edit`)return f(i);p(`reader-notes-dialog`),c(i)}}),d(`#reader-share-notes`).addEventListener(`click`,()=>S(`reader-share-dialog`)),d(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(e.notesShared||e.annotations.length===0)return;let n=d(`#reader-confirm-share`);n.disabled=!0,n.textContent=`发送中…`;let{error:i}=await r.from(`reader_note_shares`).insert({version_id:t.id,user_id:e.session.user.id});if(n.disabled=!1,n.textContent=`发给作者`,i){d(`#reader-share-copy`).textContent=`没能发出去：${a(i)}`;return}e.notesShared=!0,p(`reader-share-dialog`),l(),w(`已发给作者`,`success`)}),{render:l,openList:v,openEditorForNote:f}}function oe(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function P({app:s,session:u,member:m,version:y,chapters:b,availableBooks:C=[],onFatal:O}){let k=v(),N={session:u,chapters:b,chapter:b[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function P(){let[e,t]=await Promise.all([r.from(`annotations`).select(`*`).eq(`version_id`,y.id).eq(`author_id`,u.user.id).order(`created_at`),r.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,y.id).eq(`user_id`,u.user.id).maybeSingle()]);return e.error?O(`笔记没加载出来`,a(e.error)):t.error?O(`阅读状态没加载出来`,a(t.error)):(N.annotations=e.data||[],N.notesShared=!!t.data,!0)}let[se,F]=await Promise.all([P(),_(y.id,u.user.id)]);if(!se)return{dispose:()=>k.dispose()};N.progress=F.progress,N.visited=F.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let I=y.book?.title||`未命名作品`;x(`《${I}》`),s.innerHTML=ie({bookTitle:I,hasProgress:!!N.progress,maskedUserEmail:oe(u.user?.email),availableBooks:C});function L(){let e=d(`#reader-book-menu`);!e||e.hidden||(e.hidden=!0,d(`#reader-open-books`)?.setAttribute(`aria-expanded`,`false`))}function R(){clearTimeout(N.selectionHideTimer);let e=d(`#reader-selbar`);e&&(e.hidden=!0)}function z(){clearTimeout(N.selectionHideTimer),N.selectionHideTimer=setTimeout(()=>{let e=d(`#reader-selbar`);e&&(e.hidden=!0),N.selection=null},220)}function B(){let e=d(`.r-progress i`);if(!e)return;let t=d(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${d(`#reader-finish`)&&!d(`#reader-finish`).hidden?1:0})`;return}let n=d(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${f((r-i)/a,0,1).toFixed(4)})`}function V({immediate:e=!1}={}){if(d(`#reader-page`)?.hidden||!N.chapter||!d(`#reader-manuscript`))return;clearTimeout(N.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,n=d(`#reader-manuscript`),r=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],a=r[0]||null;for(let e of r)if(e.getBoundingClientRect().top<=120)a=e;else break;let o=Math.max(1,n.scrollHeight||1),s=f((t-(n.offsetTop||0))/o,0,1);N.progress={chapter:N.chapter.number,blockId:a?.dataset.blockId||null,blockOffset:a?.getBoundingClientRect().top??0,scrollY:t,ratio:s},i(y.id,u.user.id,N.progress,N.visited,{immediate:e})}function H(e=N.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=d(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function U(){return N.annotations.filter(e=>e.chapter_id===N.chapter.id)}function ce(){let e=n(N.chapter.content);e[0]?.type===`heading`&&e.shift(),N.blocks=e;let t=U();d(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=D(e,t,e=>M(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function le(){let e=d(`#reader-manuscript`);if(!e||h(e))return;let t=U();for(let e of N.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=D(e,t,e=>M(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function W(){let e=d(`#reader-chapter-grid`);if(!e||!N.chapter)return;let t=new Map;for(let e of N.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=N.chapters.map(e=>{let n=e.number===N.chapter.number,r=N.visited.has(e.number),i=n?`当前`:r?`已读`:`未读`,a=T(e),s=a.short.startsWith(`楔子`)?a.short:String(e.number).padStart(2,`0`),c=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${n?`current`:r?`read`:`unread`}" ${n?`aria-current="page"`:``} aria-label="${o(a.short)}，${i}${c?`，${c} 条笔记`:``}"><span>${o(s)}</span>${c?`<small>${c}</small>`:``}</button>`}).join(``)}function G(){N.visited.add(N.chapter.number);let e=T(N.chapter);d(`#reader-chapter-kicker`).textContent=e.label,d(`#reader-chapter-title`).textContent=e.name||e.label,ce();let t=N.chapters.findIndex(e=>e.id===N.chapter.id),n=N.chapters[t+1];d(`#reader-previous`).hidden=t<=0,d(`#reader-next-kicker`).textContent=n?`下一章`:`最后一章`,d(`#reader-next-label`).textContent=n?T(n).label:`读完全书`,d(`#reader-chapter-label`).textContent=j(N.chapter),d(`#reader-book-pos`).textContent=`${t+1}/${N.chapters.length}`,d(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，当前在${j(N.chapter)}，共 ${N.chapters.length} 章`),x(`${j(N.chapter)} · 《${I}》`),W(),R(),requestAnimationFrame(B)}let K=ae({state:N,version:y,member:m,onHideSelbar:R,onMarksChanged:async()=>{await P()&&(le(),K.render(),W())},onLocateNote:e=>{let t=N.chapters.find(t=>t.id===e.chapter_id);t&&(d(`#reader-intro`).hidden=!0,d(`#reader-finish`).hidden=!0,d(`#reader-page`).hidden=!1,d(`#reader-open-chapters`).hidden=!1,N.chapter=t,G(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}}),q=null,J=re({shouldHold:()=>!!(d(`#reader-page`)&&!d(`#reader-page`).hidden),scope:k});function Y(e){let t=d(`#reader-toggle-tts`);t&&(t.hidden=!e),e||q?.stop({hide:!0}),J.sync()}function X(e){let t=N.chapters.find(t=>t.number===e);t&&(d(`#reader-intro`).hidden=!0,d(`#reader-finish`).hidden=!0,d(`#reader-page`).hidden=!1,d(`#reader-open-chapters`).hidden=!1,Y(!0),N.chapter=t,q?.onChapterChanged(),N.visited.add(e),N.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},i(y.id,u.user.id,N.progress,N.visited,{immediate:!0}),G(),K.render(),window.scrollTo({top:0,behavior:`auto`}),d(`.r-bar`)?.classList.remove(`is-hidden`))}function Z(e){V({immediate:!0}),N.returnPoint=N.progress?{...N.progress}:null,p(`reader-chapters-dialog`),X(e),N.returnPoint&&N.returnPoint.chapter!==e&&w(`已跳到${j(N.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=N.returnPoint;if(!e)return;let t=N.chapters.find(t=>t.number===e.chapter);t&&(N.returnPoint=null,N.chapter=t,N.progress=e,i(y.id,u.user.id,e,N.visited,{immediate:!0}),d(`#reader-finish`).hidden=!0,d(`#reader-page`).hidden=!1,G(),requestAnimationFrame(()=>H(e)))}},duration:6e3,onExpire:()=>{N.returnPoint=null}})}function Q(){if(document.querySelector(`dialog[open]`)||d(`#reader-page`)?.hidden)return;let e=d(`#reader-selbar`);if(!e)return;let t=E(d(`#reader-manuscript`));if(t.state!==`ok`)return z();clearTimeout(N.selectionHideTimer),e.dataset.state=`ok`,N.selection={...t,chapterId:N.chapter.id},ne(e,t.rect)}function $(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((N.overlapCursor.get(e)??-1)+1)%n.length;N.overlapCursor.set(e,t),r=n[t]}let i=N.annotations.find(e=>e.id===r);i&&K.openEditorForNote(i)}if(d(`#sign-out`).addEventListener(`click`,()=>r.auth.signOut()),d(`#reader-open-books`)?.addEventListener(`click`,()=>{let e=d(`#reader-book-menu`);if(!e)return;let t=e.hidden;e.hidden=!t,d(`#reader-open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),document.querySelectorAll(`[data-reader-switch-book]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=n.dataset.readerSwitchBook;L(),p(`reader-chapters-dialog`),!(!r||r===y.book?.slug)&&(V({immediate:!0}),e(`reader`,u.user.id,r),window.location.href=t(window.location.href,{bookSlug:r,mode:`read`}))})}),k.on(document,`click`,e=>{e.target.closest(`.r-book-switch`)||L()}),k.on(document,`keydown`,e=>{e.key===`Escape`&&L(),!(e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||d(`#reader-page`)?.hidden)&&(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),X(N.chapter.number-1)):e.altKey&&e.key===`ArrowRight`&&(e.preventDefault(),d(`#reader-next`)?.click()))}),d(`#start-reading`).addEventListener(`click`,()=>{d(`#reader-intro`).hidden=!0,d(`#reader-page`).hidden=!1,d(`#reader-open-chapters`).hidden=!1,Y(!0);let e=N.chapters.find(e=>e.number===N.progress?.chapter);e&&(N.chapter=e),G(),requestAnimationFrame(()=>H())}),d(`#reader-previous`).addEventListener(`click`,()=>X(N.chapter.number-1)),d(`#reader-next`).addEventListener(`click`,()=>{let e=N.chapters.find(e=>e.number===N.chapter.number+1);e?X(e.number):(d(`#reader-page`).hidden=!0,d(`#reader-finish`).hidden=!1,Y(!1),R(),B(),window.scrollTo({top:0,behavior:`auto`}))}),d(`#reader-finish-chapters`).addEventListener(`click`,()=>{W(),S(`reader-chapters-dialog`)}),d(`#reader-open-chapters`).addEventListener(`click`,()=>{W(),d(`.r-bar`)?.classList.remove(`is-hidden`),S(`reader-chapters-dialog`),requestAnimationFrame(()=>d(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),d(`#reader-open-settings`).addEventListener(`click`,()=>S(`settings-dialog`)),d(`#reader-boss-toggle`)?.addEventListener(`click`,()=>l()),d(`#reader-manuscript`).addEventListener(`click`,$),d(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&$(e)}),d(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||d(`.r-bar`)?.classList.remove(`is-hidden`)}),c(d(`#reader-selbar`)),q=A({prefix:`reader-tts`,manuscriptSelector:`#reader-manuscript`,triggerButtonId:`reader-toggle-tts`,getBlocks:()=>N.blocks,getChapterTitle:()=>{let e=T(N.chapter);return e.name?`${e.label}，${e.name}`:e.label},hasNextChapter:()=>{let e=N.chapters.findIndex(e=>e.id===N.chapter.id);return e>=0&&e<N.chapters.length-1},onNextChapter:()=>{let e=N.chapters.findIndex(e=>e.id===N.chapter.id),t=N.chapters[e+1];t&&X(t.number)},scope:k,showToast:w}),d(`#reader-selbar-speak`)?.addEventListener(`click`,()=>{let e=N.selection?.blockId||null;R(),window.getSelection()?.removeAllRanges(),q.startFromBlock(e)}),d(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===N.chapter.number&&d(`#reader-finish`).hidden)return p(`reader-chapters-dialog`);if(n>Math.max(0,...N.visited)+1){N.pendingChapter=n;let e=N.chapters.find(e=>e.number===n),t=e?T(e).label:`第 ${n} 章`;d(`#reader-jump-copy`).textContent=`前面还有没读完的章节，直接看${t}可能会提前剧透。跳过去后也可以随时点提示回到这儿。`,p(`reader-chapters-dialog`),S(`reader-jump-dialog`);return}Z(n)}),d(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=N.pendingChapter;N.pendingChapter=null,p(`reader-jump-dialog`),e&&Z(e)}),te(),ee({onBeforeChange:()=>{d(`#reader-page`)?.hidden||V()},onAfterChange:()=>{d(`#reader-page`)?.hidden||H()}}),g(),k.on(document,`selectionchange`,()=>{clearTimeout(N.selectionTimer),N.selectionTimer=setTimeout(Q,90)}),k.on(window,`scroll`,()=>{B();let e=d(`.r-bar`);if(e&&!d(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<N.lastScrollY-4?e.classList.remove(`is-hidden`):t>N.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),N.lastScrollY=t}let t=d(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Q),d(`#reader-page`)?.hidden||(clearTimeout(N.scrollTimer),N.scrollTimer=setTimeout(()=>V(),240))},{passive:!0}),k.on(window,`resize`,()=>{let e=d(`#reader-selbar`);e&&!e.hidden&&Q()}),k.on(window,`pagehide`,()=>V({immediate:!0})),k.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&V({immediate:!0})}),k.addCleanup(()=>{clearTimeout(N.scrollTimer),clearTimeout(N.selectionTimer),clearTimeout(N.selectionHideTimer)}),N.progress){let e=N.chapters.find(e=>e.number===N.progress.chapter);e&&(N.chapter=e),d(`#reader-intro`).hidden=!0,d(`#reader-page`).hidden=!1,G(),J.sync(),requestAnimationFrame(()=>H())}return K.render(),W(),{dispose:()=>k.dispose()}}export{P as mountReader};