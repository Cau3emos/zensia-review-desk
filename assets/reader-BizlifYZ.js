import{A as e,C as t,E as n,F as r,M as i,N as a,R as o,_ as s,b as c,d as l,f as u,g as d,h as f,j as p,k as m,l as h,m as g,n as _,p as v,s as y,t as b,u as x,v as S,x as C,y as w}from"./index-BMVdpe9S.js";import{d as T,i as E,o as D,s as O,t as k,u as ee}from"./annotations-C-4dDUuM.js";function te({shouldHold:e,scope:t}={}){let n=null,r=!1;async function i(){if(!n)return;let e=n;n=null;try{await e.release?.()}catch{}}async function a(){let t=typeof navigator<`u`?navigator:null,a=typeof document<`u`?document:null;if(!(!t?.wakeLock?.request||!a)){if(!(e?.()&&a.visibilityState===`visible`)){await i();return}if(!(n||r)){r=!0;try{let r=await t.wakeLock.request(`screen`);r.addEventListener?.(`release`,()=>{n===r&&(n=null)}),e?.()&&a.visibilityState===`visible`?n=r:await r.release?.().catch?.(()=>{})}catch{}finally{r=!1}}}}return typeof document<`u`&&t?.on&&t.on(document,`visibilitychange`,()=>{a()}),t?.addCleanup?.(()=>{i()}),{sync:a,release:i}}function A({bookTitle:e,hasProgress:t,maskedUserEmail:n,availableBooks:r=[]}){let i=a(e),o=r.length>1,s=o?r.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-reader-switch-book="${a(e.slug)}" class="r-book-item${e.active?` is-active`:``}">
        <span class="r-book-item__seal" aria-hidden="true">${a(Array.from(e.title)[0]||`书`)}</span>
        <strong>《${a(e.title)}》</strong>
        <span class="r-book-item__mark">${e.active?f(`check`):``}</span>
      </button>`).join(``):``,c=o?`<nav class="r-shelf" aria-label="切换作品">${r.map(e=>`<button type="button" data-reader-switch-book="${a(e.slug)}" aria-current="${e.active?`true`:`false`}" class="r-shelf__btn${e.active?` is-active`:``}">《${a(e.title)}》</button>`).join(``)}</nav>`:``,l=o?`
      <div class="r-book-switch">
        <button id="reader-open-books" class="r-bar__title-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="reader-book-menu" title="切换作品">
          <strong>《${i}》</strong>${f(`chevronDown`)}
        </button>
        <div id="reader-book-menu" class="r-book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="r-book-pop__head">书架</p>
          ${s}
        </div>
      </div>`:`<strong class="r-bar__title">《${i}》</strong>`;return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${t?``:`hidden`}>${f(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          ${l}
          <div class="r-bar__actions">
            <button id="reader-quick-theme" class="icon-button" type="button" data-quick-theme aria-label="切换夜间模式" title="切换夜间模式">${f(`moon`)}</button>
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${f(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${f(`mark`)}<span>笔记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${c}
        ${w(e)}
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
            ${f(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${f(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${w(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">随时可以翻看或补充笔记，准备好了再发给作者。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${f(`mark`)}<span>查看我的笔记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${f(`list`)}<span>回到目录</span></button>
        </div>
        ${o?`<div class="r-finish__shelf"><p class="r-finish__shelf-label">读其他作品</p>${c}</div>`:``}
      </section>

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${f(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${f(`note`)}<span>写想法</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${f(`close`)}</button></header>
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
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的笔记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${f(`close`)}</button></header>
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
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${f(`close`)}</button></header>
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

      ${_(`<footer class="sheet-foot"><span>${a(n)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${C}
    </div>`}function j(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function M({state:e,version:n,member:r,onHideSelbar:d,onMarksChanged:p,onLocateNote:m}){function h(){let t=y(`#reader-notes-list`);if(!t)return;let n=e.annotations.length,r=y(`#reader-note-count`);r&&(r.hidden=n===0,r.textContent=String(n));let i=y(`#reader-open-notes`);i?.setAttribute(`aria-label`,`我的笔记，${n} 条${e.notesShared?`，已发给作者`:``}`),i?.toggleAttribute(`data-shared`,e.notesShared),y(`#reader-notes-sub`).textContent=n?`共 ${n} 条 · ${e.notesShared?`作者已可见`:`仅自己可见`}`:`仅自己可见`;let o=new Map(e.chapters.map((e,t)=>[e.id,t])),s=new Map,c=[...e.annotations].sort((e,t)=>(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of c)s.has(e.chapter_id)||s.set(e.chapter_id,[]),s.get(e.chapter_id).push(e);t.innerHTML=[...s.entries()].map(([t,n])=>{let r=e.chapters.find(e=>e.id===t);return`<section class="r-notes__group">
        <h3>${r?a(D(r)):`其他章节`}</h3>
        ${n.map(e=>{let t=E(e)?``:`<p>${a(e.comment)}</p>`;return`<article class="r-note" data-note-id="${a(e.id)}">
            <blockquote class="quote">${a(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">看原文</button><button type="button" data-reader-note-action="edit">${t?`修改`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${f(`mark`)}<p>还没有笔记</p><p class="empty__sub">读到有感触的地方，选中文字就能划线或记下想法。</p></div>`;let l=y(`#reader-share-notes`),u=y(`#reader-share-status`);l.disabled=e.notesShared||n===0,l.innerHTML=e.notesShared?`${f(`check`)}<span>已发给作者</span>`:`发给作者`,u.textContent=e.notesShared?`作者已经能看到你的笔记了，后续添改也会自动更新。`:`读完后可以发给作者，发过之后也随时能改。`}function g(t,n=``,r=null){e.editId=r,e.selection=t,y(`#reader-selected-quote`).textContent=t.quote,y(`#reader-note-text`).value=n,y(`#reader-note-error`).textContent=``,y(`#reader-note-error`).dataset.kind=``,y(`#reader-note-title`).textContent=r&&n?`修改想法`:`写想法`,y(`#reader-delete-note`).hidden=!r,l(`reader-notes-dialog`),d(),s(`reader-note-dialog`),(!r||!u.matches)&&requestAnimationFrame(()=>y(`#reader-note-text`).focus())}function _(e){g(j(e),E(e)?``:e.comment,e.id)}async function v({anchor:a,comment:s,editId:c}){try{let{data:l,error:u}=await o.auth.getSession();if(u||!l.session)return`登录状态已失效，请刷新页面后重试`;e.session=l.session;let d=new AbortController,f=window.setTimeout(()=>d.abort(),15e3);try{let o=await k({base:{versionId:n.id,authorId:e.session.user.id,authorName:t(r.display_name,r.role),category:`其他`,severity:`疑问`,comment:s||`（仅划线）`},anchor:a,kind:s?`review`:`highlight`,editId:c,signal:d.signal});return o.error?i(o.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(f)}}catch(e){return i(e,`网络连接异常，请稍后重试`)}}async function b(e){let{error:t}=await o.from(`annotations`).delete().eq(`id`,e.id);if(t){c(`删除失败：${i(t)}`,`error`);return}await p(),c(`已删除`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await v({anchor:j(e),comment:E(e)?``:e.comment,editId:null});if(t)return c(`恢复失败：${t}`,`error`);await p(),c(`已恢复`,`success`)}}})}async function x(){let t=e.selection;if(!t)return;let n=y(`#reader-quick-mark`);n.disabled=!0;let r=await v({anchor:t,comment:``,editId:null});if(n.disabled=!1,r)return c(`划线失败：${r}`,`error`);e.selection=null,window.getSelection()?.removeAllRanges(),d(),await p();let i=[...e.annotations].reverse().find(e=>e.block_id===t.blockId&&e.quote===t.quote&&e.chapter_id===t.chapterId);c(`已划线`,`success`,i?{action:{label:`写想法`,run:()=>_(i)}}:{})}function S(){h(),s(`reader-notes-dialog`)}return y(`#reader-quick-mark`).addEventListener(`click`,x),y(`#reader-mark-selection`).addEventListener(`click`,()=>{e.selection&&g(e.selection,``,null)}),y(`#reader-note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let n=y(`#reader-note-error`),r=y(`#reader-save-note`);if(!e.selection){n.dataset.kind=`error`,n.textContent=`刚才选中的文字位置变了，关掉重选一下就好。`;return}r.disabled=!0,r.textContent=`保存中…`,n.dataset.kind=``,n.textContent=``;let i=await v({anchor:e.selection,comment:y(`#reader-note-text`).value.trim(),editId:e.editId});if(r.disabled=!1,r.textContent=`保存`,i){n.dataset.kind=`error`,n.textContent=`保存失败：${i}`;return}let a=!!e.editId;l(`reader-note-dialog`),e.selection=null,e.editId=null,window.getSelection()?.removeAllRanges(),await p(),c(a?`已更新`:`已保存`,`success`)}),y(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&y(`#reader-note-form`).requestSubmit()}),y(`#reader-delete-note`).addEventListener(`click`,()=>{let t=e.annotations.find(t=>t.id===e.editId);l(`reader-note-dialog`),t&&b(t)}),y(`#reader-open-notes`).addEventListener(`click`,S),y(`#reader-finish-notes`).addEventListener(`click`,S),y(`#reader-notes-list`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,r=t.target.closest(`[data-note-id]`),i=e.annotations.find(e=>e.id===r?.dataset.noteId);if(!(!n||!i)){if(n===`delete`)return b(i);if(n===`edit`)return _(i);l(`reader-notes-dialog`),m(i)}}),y(`#reader-share-notes`).addEventListener(`click`,()=>s(`reader-share-dialog`)),y(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(e.notesShared||e.annotations.length===0)return;let t=y(`#reader-confirm-share`);t.disabled=!0,t.textContent=`发送中…`;let{error:r}=await o.from(`reader_note_shares`).insert({version_id:n.id,user_id:e.session.user.id});if(t.disabled=!1,t.textContent=`发给作者`,r){y(`#reader-share-copy`).textContent=`没能发出去：${i(r)}`;return}e.notesShared=!0,l(`reader-share-dialog`),h(),c(`已发给作者`,`success`)}),{render:h,openList:S,openEditorForNote:_}}function N(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function P({app:t,session:u,member:f,version:_,chapters:C,availableBooks:w=[],onFatal:k}){let j=v(),P={session:u,chapters:C,chapter:C[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function F(){let[e,t]=await Promise.all([o.from(`annotations`).select(`*`).eq(`version_id`,_.id).eq(`author_id`,u.user.id).order(`created_at`),o.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,_.id).eq(`user_id`,u.user.id).maybeSingle()]);return e.error?k(`笔记没加载出来`,i(e.error)):t.error?k(`阅读状态没加载出来`,i(t.error)):(P.annotations=e.data||[],P.notesShared=!!t.data,!0)}let[I,L]=await Promise.all([F(),e(_.id,u.user.id)]);if(!I)return{dispose:()=>j.dispose()};P.progress=L.progress,P.visited=L.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let R=_.book?.title||`未命名作品`;document.title=`《${R}》`,t.innerHTML=A({bookTitle:R,hasProgress:!!P.progress,maskedUserEmail:N(u.user?.email),availableBooks:w});function z(){let e=y(`#reader-book-menu`);!e||e.hidden||(e.hidden=!0,y(`#reader-open-books`)?.setAttribute(`aria-expanded`,`false`))}function B(){clearTimeout(P.selectionHideTimer);let e=y(`#reader-selbar`);e&&(e.hidden=!0)}function ne(){clearTimeout(P.selectionHideTimer),P.selectionHideTimer=setTimeout(()=>{let e=y(`#reader-selbar`);e&&(e.hidden=!0),P.selection=null},220)}function V(){let e=y(`.r-progress i`);if(!e)return;let t=y(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${y(`#reader-finish`)&&!y(`#reader-finish`).hidden?1:0})`;return}let n=y(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${x((r-i)/a,0,1).toFixed(4)})`}function H({immediate:e=!1}={}){if(y(`#reader-page`)?.hidden||!P.chapter||!y(`#reader-manuscript`))return;clearTimeout(P.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,n=y(`#reader-manuscript`),r=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],i=r[0]||null;for(let e of r)if(e.getBoundingClientRect().top<=120)i=e;else break;let a=Math.max(1,n.scrollHeight||1),o=x((t-(n.offsetTop||0))/a,0,1);P.progress={chapter:P.chapter.number,blockId:i?.dataset.blockId||null,blockOffset:i?.getBoundingClientRect().top??0,scrollY:t,ratio:o},p(_.id,u.user.id,P.progress,P.visited,{immediate:e})}function U(e=P.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=y(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function W(){return P.annotations.filter(e=>e.chapter_id===P.chapter.id)}function re(){let e=r(P.chapter.content);e[0]?.type===`heading`&&e.shift(),P.blocks=e;let t=W();y(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=T(e,t,e=>E(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function ie(){let e=y(`#reader-manuscript`);if(!e||g(e))return;let t=W();for(let e of P.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=T(e,t,e=>E(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function G(){let e=y(`#reader-chapter-grid`);if(!e||!P.chapter)return;let t=new Map;for(let e of P.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=P.chapters.map(e=>{let n=e.number===P.chapter.number,r=P.visited.has(e.number),i=n?`当前`:r?`已读`:`未读`,o=O(e),s=o.short.startsWith(`楔子`)?o.short:String(e.number).padStart(2,`0`),c=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${n?`current`:r?`read`:`unread`}" ${n?`aria-current="page"`:``} aria-label="${a(o.short)}，${i}${c?`，${c} 条笔记`:``}"><span>${a(s)}</span>${c?`<small>${c}</small>`:``}</button>`}).join(``)}function K(){P.visited.add(P.chapter.number);let e=O(P.chapter),t=e.name?e.label:e.part,n=y(`#reader-chapter-kicker`);n&&(n.textContent=t,n.hidden=!t),y(`#reader-chapter-title`).textContent=e.name||e.label,re();let r=P.chapters.findIndex(e=>e.id===P.chapter.id),i=P.chapters[r+1];y(`#reader-previous`).hidden=r<=0,y(`#reader-next-kicker`).textContent=i?`下一章`:`最后一章`,y(`#reader-next-label`).textContent=i?O(i).label:`读完全书`,y(`#reader-chapter-label`).textContent=D(P.chapter),y(`#reader-book-pos`).textContent=`${r+1}/${P.chapters.length}`,y(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，当前在${D(P.chapter)}，共 ${P.chapters.length} 章`),document.title=`${D(P.chapter)} · 《${R}》`,G(),B(),requestAnimationFrame(V)}let q=M({state:P,version:_,member:f,onHideSelbar:B,onMarksChanged:async()=>{await F()&&(ie(),q.render(),G())},onLocateNote:e=>{let t=P.chapters.find(t=>t.id===e.chapter_id);t&&(y(`#reader-intro`).hidden=!0,y(`#reader-finish`).hidden=!0,y(`#reader-page`).hidden=!1,y(`#reader-open-chapters`).hidden=!1,P.chapter=t,K(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}}),J=te({shouldHold:()=>!!(y(`#reader-page`)&&!y(`#reader-page`).hidden),scope:j});function Y(){J.sync()}function X(e){let t=P.chapters.find(t=>t.number===e);t&&(y(`#reader-intro`).hidden=!0,y(`#reader-finish`).hidden=!0,y(`#reader-page`).hidden=!1,y(`#reader-open-chapters`).hidden=!1,Y(),P.chapter=t,P.visited.add(e),P.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},p(_.id,u.user.id,P.progress,P.visited,{immediate:!0}),K(),q.render(),window.scrollTo({top:0,behavior:`auto`}),y(`.r-bar`)?.classList.remove(`is-hidden`))}function Z(e){H({immediate:!0}),P.returnPoint=P.progress?{...P.progress}:null,l(`reader-chapters-dialog`),X(e),P.returnPoint&&P.returnPoint.chapter!==e&&c(`已跳到${D(P.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=P.returnPoint;if(!e)return;let t=P.chapters.find(t=>t.number===e.chapter);t&&(P.returnPoint=null,P.chapter=t,P.progress=e,p(_.id,u.user.id,e,P.visited,{immediate:!0}),y(`#reader-finish`).hidden=!0,y(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>U(e)))}},duration:6e3,onExpire:()=>{P.returnPoint=null}})}function Q(){if(document.querySelector(`dialog[open]`)||y(`#reader-page`)?.hidden)return;let e=y(`#reader-selbar`);if(!e)return;let t=ee(y(`#reader-manuscript`));if(t.state!==`ok`)return ne();clearTimeout(P.selectionHideTimer),e.dataset.state=`ok`,P.selection={...t,chapterId:P.chapter.id},S(e,t.rect)}function $(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((P.overlapCursor.get(e)??-1)+1)%n.length;P.overlapCursor.set(e,t),r=n[t]}let i=P.annotations.find(e=>e.id===r);i&&q.openEditorForNote(i)}if(y(`#sign-out`).addEventListener(`click`,()=>o.auth.signOut()),y(`#reader-open-books`)?.addEventListener(`click`,()=>{let e=y(`#reader-book-menu`);if(!e)return;let t=e.hidden;e.hidden=!t,y(`#reader-open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),document.querySelectorAll(`[data-reader-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.readerSwitchBook;z(),l(`reader-chapters-dialog`),!(!t||t===_.book?.slug)&&(H({immediate:!0}),m(`reader`,u.user.id,t),window.location.href=n(window.location.href,{bookSlug:t,mode:`read`}))})}),j.on(document,`click`,e=>{e.target.closest(`.r-book-switch`)||z()}),j.on(document,`keydown`,e=>{e.key===`Escape`&&z(),!(e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||y(`#reader-page`)?.hidden)&&(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),X(P.chapter.number-1)):e.altKey&&e.key===`ArrowRight`&&(e.preventDefault(),y(`#reader-next`)?.click()))}),y(`#start-reading`).addEventListener(`click`,()=>{y(`#reader-intro`).hidden=!0,y(`#reader-page`).hidden=!1,y(`#reader-open-chapters`).hidden=!1,Y(!0);let e=P.chapters.find(e=>e.number===P.progress?.chapter);e&&(P.chapter=e),K(),requestAnimationFrame(()=>U())}),y(`#reader-previous`).addEventListener(`click`,()=>X(P.chapter.number-1)),y(`#reader-next`).addEventListener(`click`,()=>{let e=P.chapters.find(e=>e.number===P.chapter.number+1);e?X(e.number):(y(`#reader-page`).hidden=!0,y(`#reader-finish`).hidden=!1,Y(!1),B(),V(),window.scrollTo({top:0,behavior:`auto`}))}),y(`#reader-finish-chapters`).addEventListener(`click`,()=>{G(),s(`reader-chapters-dialog`)}),y(`#reader-open-chapters`).addEventListener(`click`,()=>{G(),y(`.r-bar`)?.classList.remove(`is-hidden`),s(`reader-chapters-dialog`),requestAnimationFrame(()=>y(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),y(`#reader-open-settings`).addEventListener(`click`,()=>s(`settings-dialog`)),y(`#reader-manuscript`).addEventListener(`click`,$),y(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&$(e)}),y(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||y(`.r-bar`)?.classList.remove(`is-hidden`)}),d(y(`#reader-selbar`)),y(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===P.chapter.number&&y(`#reader-finish`).hidden)return l(`reader-chapters-dialog`);if(n>Math.max(0,...P.visited)+1){P.pendingChapter=n;let e=P.chapters.find(e=>e.number===n),t=e?O(e).label:`第 ${n} 章`;y(`#reader-jump-copy`).textContent=`前面还有没读完的章节，直接看${t}可能会提前剧透。跳过去后也可以随时点提示回到这儿。`,l(`reader-chapters-dialog`),s(`reader-jump-dialog`);return}Z(n)}),y(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=P.pendingChapter;P.pendingChapter=null,l(`reader-jump-dialog`),e&&Z(e)}),h(),b({onBeforeChange:()=>{y(`#reader-page`)?.hidden||H()},onAfterChange:()=>{y(`#reader-page`)?.hidden||U()}}),j.on(document,`selectionchange`,()=>{clearTimeout(P.selectionTimer),P.selectionTimer=setTimeout(Q,90)}),j.on(window,`scroll`,()=>{V();let e=y(`.r-bar`);if(e&&!y(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<P.lastScrollY-4?e.classList.remove(`is-hidden`):t>P.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),P.lastScrollY=t}let t=y(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Q),y(`#reader-page`)?.hidden||(clearTimeout(P.scrollTimer),P.scrollTimer=setTimeout(()=>H(),240))},{passive:!0}),j.on(window,`resize`,()=>{let e=y(`#reader-selbar`);e&&!e.hidden&&Q()}),j.on(window,`pagehide`,()=>H({immediate:!0})),j.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&H({immediate:!0})}),j.addCleanup(()=>{clearTimeout(P.scrollTimer),clearTimeout(P.selectionTimer),clearTimeout(P.selectionHideTimer)}),P.progress){let e=P.chapters.find(e=>e.number===P.progress.chapter);e&&(P.chapter=e),y(`#reader-intro`).hidden=!0,y(`#reader-page`).hidden=!1,K(),J.sync(),requestAnimationFrame(()=>U())}return q.render(),G(),{dispose:()=>j.dispose()}}export{P as mountReader};