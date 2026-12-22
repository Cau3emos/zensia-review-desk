import{A as e,D as t,M as n,O as r,P as i,_ as a,a as o,b as s,c,d as l,f as u,g as d,h as f,i as p,j as m,k as h,l as g,m as _,n as v,o as y,p as ee,r as b,t as te,u as x,v as S,w as ne,y as C}from"./index-CJBtHlyQ.js";import{d as w,i as T,n as E,o as D,r as O,s as k,t as A,u as re}from"./annotations-Dli4gmLL.js";function ie({bookTitle:e,hasProgress:t,maskedUserEmail:n,availableBooks:r=[]}){let i=m(e),a=r.length>1,o=a?r.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-reader-switch-book="${m(e.slug)}" class="r-book-item${e.active?` is-active`:``}">
        <span class="r-book-item__seal" aria-hidden="true">${m(Array.from(e.title)[0]||`书`)}</span>
        <strong>《${m(e.title)}》</strong>
        <span class="r-book-item__mark">${e.active?_(`check`):``}</span>
      </button>`).join(``):``,c=a?`<nav class="r-shelf" aria-label="切换作品">${r.map(e=>`<button type="button" data-reader-switch-book="${m(e.slug)}" aria-current="${e.active?`true`:`false`}" class="r-shelf__btn${e.active?` is-active`:``}">《${m(e.title)}》</button>`).join(``)}</nav>`:``,l=a?`
      <div class="r-book-switch stealth-hide">
        <button id="reader-open-books" class="r-bar__title-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="reader-book-menu" title="切换作品">
          <strong>《${i}》</strong>${_(`chevronDown`)}
        </button>
        <div id="reader-book-menu" class="r-book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="r-book-pop__head">受邀书架</p>
          ${o}
        </div>
      </div>`:`<strong class="r-bar__title stealth-hide">《${i}》</strong>`;return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${t?``:`hidden`}>${_(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          ${l}
          <strong class="r-bar__title stealth-only" data-stealth-brand-name>Antigravity</strong>
          <div class="r-bar__actions">
            <button id="reader-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
            <button id="reader-toggle-tts" class="icon-button" type="button" aria-pressed="false" aria-label="朗读正文" title="朗读正文" ${t?``:`hidden`}>${_(`headphones`)}</button>
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${_(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${_(`mark`)}<span>标记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${c}
        ${S(e)}
        <h1>《${i}》</h1>
        <ol class="r-rules">
          <li>按自己的节奏阅读即可，系统会自动记住进度。</li>
          <li>选中文字可随时划线或写想法，默认仅自己可见。</li>
          <li>阅读期间请勿查阅资料或与他人讨论。</li>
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
            ${_(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${_(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${S(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">你可以随时查看或补充标记，准备好了再同步给发起人。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${_(`mark`)}<span>查看我的标记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${_(`list`)}<span>返回目录</span></button>
        </div>
        ${a?`<div class="r-finish__shelf"><p class="r-finish__shelf-label">继续阅读其他受邀作品</p>${c}</div>`:``}
      </section>

      ${T(`reader-tts`)}

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${_(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${_(`note`)}<span>写想法</span></button>
        <button id="reader-selbar-speak" type="button" data-for="ok">${_(`headphones`)}<span>朗读</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${_(`close`)}</button></header>
          <blockquote id="reader-selected-quote" class="quote"></blockquote>
          <label class="field">
            <span>想法（选填）</span>
            <textarea id="reader-note-text" rows="3" placeholder="记下你的感受或疑问…"></textarea>
          </label>
          <p id="reader-note-error" class="form-message" role="status" aria-live="polite"></p>
          <div class="sheet-actions">
            <button id="reader-delete-note" class="text-button text-button--danger" type="button" hidden>删除标记</button>
            <span class="spacer"></span>
            <button id="reader-cancel-note" class="button" type="button" data-close>取消</button>
            <button id="reader-save-note" class="button button--accent" type="submit">保存</button>
          </div>
        </form>
      </dialog>

      <dialog id="reader-notes-dialog" class="sheet" aria-labelledby="reader-notes-title">
        <section class="sheet-body">
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的标记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${_(`close`)}</button></header>
          <div id="reader-notes-list" class="r-notes"></div>
          <footer class="share-box">
            <p id="reader-share-status"></p>
            <button id="reader-share-notes" class="button button--accent" type="button">同步给发起人</button>
          </footer>
        </section>
      </dialog>

      <dialog id="reader-share-dialog" class="sheet sheet--compact sheet--confirm" aria-labelledby="reader-share-title">
        <section class="sheet-body">
          <h2 id="reader-share-title">同步标记给发起人？</h2>
          <p id="reader-share-copy" class="sheet-p">同步后发起人即可查看你的全部标记。你之后仍可随时增删，变更会自动同步。</p>
          <div class="sheet-actions"><span class="spacer"></span><button id="reader-cancel-share" class="button" type="button" data-close>暂不</button><button id="reader-confirm-share" class="button button--accent" type="button">确认同步</button></div>
        </section>
      </dialog>

      <dialog id="reader-chapters-dialog" class="sheet" aria-labelledby="reader-chapters-title">
        <section class="sheet-body">
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${_(`close`)}</button></header>
          ${a?`<div class="r-chapters-shelf"><span class="r-chapters-shelf__label">切换作品</span>${c}</div>`:``}
          <div id="reader-chapter-grid" class="r-grid"></div>
          <p class="r-grid-legend"><span><i class="dot dot--current"></i>当前</span><span><i class="dot dot--read"></i>已读</span><span><i class="dot"></i>未读</span></p>
        </section>
      </dialog>

      <dialog id="reader-jump-dialog" class="sheet sheet--compact sheet--confirm" aria-labelledby="reader-jump-title">
        <section class="sheet-body">
          <h2 id="reader-jump-title">跳过未读章节？</h2>
          <p id="reader-jump-copy" class="sheet-p"></p>
          <div class="sheet-actions"><span class="spacer"></span><button id="reader-cancel-jump" class="button" type="button" data-close>取消</button><button id="reader-confirm-jump" class="button button--accent" type="button">前往</button></div>
        </section>
      </dialog>

      ${v(`<footer class="sheet-foot"><span>${m(n)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${s}
    </div>`}function j(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function M({state:t,version:n,member:r,onHideSelbar:a,onMarksChanged:o,onLocateNote:s}){function c(){let e=y(`#reader-notes-list`);if(!e)return;let n=t.annotations.length,r=y(`#reader-note-count`);r&&(r.hidden=n===0,r.textContent=String(n));let i=y(`#reader-open-notes`);i?.setAttribute(`aria-label`,`我的标记，${n} 处${t.notesShared?`，已同步`:``}`),i?.toggleAttribute(`data-shared`,t.notesShared),y(`#reader-notes-sub`).textContent=n?`共 ${n} 处 · ${t.notesShared?`已同步给发起人`:`仅自己可见`}`:`仅自己可见`;let a=new Map(t.chapters.map((e,t)=>[e.id,t])),o=new Map,s=[...t.annotations].sort((e,t)=>(a.get(e.chapter_id)??0)-(a.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of s)o.has(e.chapter_id)||o.set(e.chapter_id,[]),o.get(e.chapter_id).push(e);e.innerHTML=[...o.entries()].map(([e,n])=>{let r=t.chapters.find(t=>t.id===e);return`<section class="r-notes__group">
        <h3>${r?m(D(r)):`未知篇目`}</h3>
        ${n.map(e=>{let t=A(e)?``:`<p>${m(e.comment)}</p>`;return`<article class="r-note" data-note-id="${m(e.id)}">
            <blockquote class="quote">${m(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">定位</button><button type="button" data-reader-note-action="edit">${t?`编辑`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${_(`mark`)}<p>暂无标记</p><p class="empty__sub">阅读时选中文字，即可划线或写下想法。</p></div>`;let c=y(`#reader-share-notes`),l=y(`#reader-share-status`);c.disabled=t.notesShared||n===0,c.innerHTML=t.notesShared?`${_(`check`)}<span>已同步</span>`:`同步给发起人`,l.textContent=t.notesShared?`已同步给发起人，后续修改会自动更新。`:`读完后可同步给发起人，之后仍可随时修改。`}function u(e,n=``,r=null){t.editId=r,t.selection=e,y(`#reader-selected-quote`).textContent=e.quote,y(`#reader-note-text`).value=n,y(`#reader-note-error`).textContent=``,y(`#reader-note-error`).dataset.kind=``,y(`#reader-note-title`).textContent=r?`编辑标记`:`写想法`,y(`#reader-delete-note`).hidden=!r,x(`reader-notes-dialog`),a(),d(`reader-note-dialog`),(!r||!l.matches)&&requestAnimationFrame(()=>y(`#reader-note-text`).focus())}function f(e){u(j(e),A(e)?``:e.comment,e.id)}async function p({anchor:a,comment:o,editId:s}){try{let{data:c,error:l}=await i.auth.getSession();if(l||!c.session)return`登录状态已失效，请刷新页面后重试`;t.session=c.session;let u=new AbortController,d=window.setTimeout(()=>u.abort(),15e3);try{let i=await E({base:{versionId:n.id,authorId:t.session.user.id,authorName:r.display_name,category:`其他`,severity:`疑问`,comment:o||`（仅划线）`},anchor:a,kind:o?`review`:`highlight`,editId:s,signal:u.signal});return i.error?e(i.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(d)}}catch(t){return e(t,`网络连接异常，请稍后重试`)}}async function h(t){let{error:n}=await i.from(`annotations`).delete().eq(`id`,t.id);if(n){C(`删除失败：${e(n)}`,`error`);return}await o(),C(`已删除标记`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await p({anchor:j(t),comment:A(t)?``:t.comment,editId:null});if(e)return C(`恢复失败：${e}`,`error`);await o(),C(`已恢复`,`success`)}}})}async function g(){let e=t.selection;if(!e)return;let n=y(`#reader-quick-mark`);n.disabled=!0;let r=await p({anchor:e,comment:``,editId:null});if(n.disabled=!1,r)return C(`划线失败：${r}`,`error`);t.selection=null,window.getSelection()?.removeAllRanges(),a(),await o();let i=[...t.annotations].reverse().find(t=>t.block_id===e.blockId&&t.quote===e.quote&&t.chapter_id===e.chapterId);C(`已划线`,`success`,i?{action:{label:`写想法`,run:()=>f(i)}}:{})}function v(){c(),d(`reader-notes-dialog`)}return y(`#reader-quick-mark`).addEventListener(`click`,g),y(`#reader-mark-selection`).addEventListener(`click`,()=>{t.selection&&u(t.selection,``,null)}),y(`#reader-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let n=y(`#reader-note-error`),r=y(`#reader-save-note`);if(!t.selection){n.dataset.kind=`error`,n.textContent=`选中的原文已失效，请关闭后重新选择。`;return}r.disabled=!0,r.textContent=`保存中…`,n.dataset.kind=``,n.textContent=``;let i=await p({anchor:t.selection,comment:y(`#reader-note-text`).value.trim(),editId:t.editId});if(r.disabled=!1,r.textContent=`保存`,i){n.dataset.kind=`error`,n.textContent=`保存失败：${i}`;return}let a=!!t.editId;x(`reader-note-dialog`),t.selection=null,t.editId=null,window.getSelection()?.removeAllRanges(),await o(),C(a?`已更新`:`已保存`,`success`)}),y(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&y(`#reader-note-form`).requestSubmit()}),y(`#reader-delete-note`).addEventListener(`click`,()=>{let e=t.annotations.find(e=>e.id===t.editId);x(`reader-note-dialog`),e&&h(e)}),y(`#reader-open-notes`).addEventListener(`click`,v),y(`#reader-finish-notes`).addEventListener(`click`,v),y(`#reader-notes-list`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,r=e.target.closest(`[data-note-id]`),i=t.annotations.find(e=>e.id===r?.dataset.noteId);if(!(!n||!i)){if(n===`delete`)return h(i);if(n===`edit`)return f(i);x(`reader-notes-dialog`),s(i)}}),y(`#reader-share-notes`).addEventListener(`click`,()=>d(`reader-share-dialog`)),y(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(t.notesShared||t.annotations.length===0)return;let r=y(`#reader-confirm-share`);r.disabled=!0,r.textContent=`同步中…`;let{error:a}=await i.from(`reader_note_shares`).insert({version_id:n.id,user_id:t.session.user.id});if(r.disabled=!1,r.textContent=`确认同步`,a){y(`#reader-share-copy`).textContent=`同步失败：${e(a)}`;return}t.notesShared=!0,x(`reader-share-dialog`),c(),C(`已同步给发起人`,`success`)}),{render:c,openList:v,openEditorForNote:f}}function N(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function P({app:s,session:l,member:_,version:v,chapters:S,availableBooks:T=[],onFatal:E}){let j=u(),P={session:l,chapters:S,chapter:S[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function F(){let[t,n]=await Promise.all([i.from(`annotations`).select(`*`).eq(`version_id`,v.id).eq(`author_id`,l.user.id).order(`created_at`),i.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,v.id).eq(`user_id`,l.user.id).maybeSingle()]);return t.error?E(`标记加载失败`,e(t.error)):n.error?E(`状态加载失败`,e(n.error)):(P.annotations=t.data||[],P.notesShared=!!n.data,!0)}let[I,L]=await Promise.all([F(),r(v.id,l.user.id)]);if(!I)return{dispose:()=>j.dispose()};P.progress=L.progress,P.visited=L.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let R=v.book?.title||`未命名作品`;b(`《${R}》`),s.innerHTML=ie({bookTitle:R,hasProgress:!!P.progress,maskedUserEmail:N(l.user?.email),availableBooks:T});function z(){let e=y(`#reader-book-menu`);!e||e.hidden||(e.hidden=!0,y(`#reader-open-books`)?.setAttribute(`aria-expanded`,`false`))}function B(){clearTimeout(P.selectionHideTimer);let e=y(`#reader-selbar`);e&&(e.hidden=!0)}function ae(){clearTimeout(P.selectionHideTimer),P.selectionHideTimer=setTimeout(()=>{let e=y(`#reader-selbar`);e&&(e.hidden=!0),P.selection=null},220)}function V(){let e=y(`.r-progress i`);if(!e)return;let t=y(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${y(`#reader-finish`)&&!y(`#reader-finish`).hidden?1:0})`;return}let n=y(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${g((r-i)/a,0,1).toFixed(4)})`}function H({immediate:e=!1}={}){if(y(`#reader-page`)?.hidden||!P.chapter||!y(`#reader-manuscript`))return;clearTimeout(P.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,n=y(`#reader-manuscript`),r=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],i=r[0]||null;for(let e of r)if(e.getBoundingClientRect().top<=120)i=e;else break;let a=Math.max(1,n.scrollHeight||1),o=g((t-(n.offsetTop||0))/a,0,1);P.progress={chapter:P.chapter.number,blockId:i?.dataset.blockId||null,blockOffset:i?.getBoundingClientRect().top??0,scrollY:t,ratio:o},h(v.id,l.user.id,P.progress,P.visited,{immediate:e})}function U(e=P.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=y(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function W(){return P.annotations.filter(e=>e.chapter_id===P.chapter.id)}function oe(){let e=n(P.chapter.content);e[0]?.type===`heading`&&e.shift(),P.blocks=e;let t=W();y(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=w(e,t,e=>A(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function se(){let e=y(`#reader-manuscript`);if(!e||ee(e))return;let t=W();for(let e of P.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=w(e,t,e=>A(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function G(){let e=y(`#reader-chapter-grid`);if(!e||!P.chapter)return;let t=new Map;for(let e of P.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=P.chapters.map(e=>{let n=e.number===P.chapter.number,r=P.visited.has(e.number),i=n?`当前`:r?`已读`:`未读`,a=k(e),o=a.short.startsWith(`楔子`)?a.short:String(e.number).padStart(2,`0`),s=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${n?`current`:r?`read`:`unread`}" ${n?`aria-current="page"`:``} aria-label="${m(a.short)}，${i}${s?`，${s} 处标记`:``}"><span>${m(o)}</span>${s?`<small>${s}</small>`:``}</button>`}).join(``)}function K(){P.visited.add(P.chapter.number);let e=k(P.chapter);y(`#reader-chapter-kicker`).textContent=e.label,y(`#reader-chapter-title`).textContent=e.name||e.label,oe();let t=P.chapters.findIndex(e=>e.id===P.chapter.id),n=P.chapters[t+1];y(`#reader-previous`).hidden=t<=0,y(`#reader-next-kicker`).textContent=n?`下一章`:`已至末章`,y(`#reader-next-label`).textContent=n?k(n).label:`完成阅读`,y(`#reader-chapter-label`).textContent=D(P.chapter),y(`#reader-book-pos`).textContent=`${t+1}/${P.chapters.length}`,y(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，现在在${D(P.chapter)}，共 ${P.chapters.length} 篇`),b(`${D(P.chapter)} · 《${R}》`),G(),B(),requestAnimationFrame(V)}let q=M({state:P,version:v,member:_,onHideSelbar:B,onMarksChanged:async()=>{await F()&&(se(),q.render(),G())},onLocateNote:e=>{let t=P.chapters.find(t=>t.id===e.chapter_id);t&&(y(`#reader-intro`).hidden=!0,y(`#reader-finish`).hidden=!0,y(`#reader-page`).hidden=!1,y(`#reader-open-chapters`).hidden=!1,P.chapter=t,K(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}}),J=null;function Y(e){let t=y(`#reader-toggle-tts`);t&&(t.hidden=!e),e||J?.stop({hide:!0})}function X(e){let t=P.chapters.find(t=>t.number===e);t&&(y(`#reader-intro`).hidden=!0,y(`#reader-finish`).hidden=!0,y(`#reader-page`).hidden=!1,y(`#reader-open-chapters`).hidden=!1,Y(!0),P.chapter=t,J?.onChapterChanged(),P.visited.add(e),P.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},h(v.id,l.user.id,P.progress,P.visited,{immediate:!0}),K(),q.render(),window.scrollTo({top:0,behavior:`auto`}),y(`.r-bar`)?.classList.remove(`is-hidden`))}function Z(e){H({immediate:!0}),P.returnPoint=P.progress?{...P.progress}:null,x(`reader-chapters-dialog`),X(e),P.returnPoint&&P.returnPoint.chapter!==e&&C(`已跳到${D(P.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=P.returnPoint;if(!e)return;let t=P.chapters.find(t=>t.number===e.chapter);t&&(P.returnPoint=null,P.chapter=t,P.progress=e,h(v.id,l.user.id,e,P.visited,{immediate:!0}),y(`#reader-finish`).hidden=!0,y(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>U(e)))}},duration:6e3,onExpire:()=>{P.returnPoint=null}})}function Q(){if(document.querySelector(`dialog[open]`)||y(`#reader-page`)?.hidden)return;let e=y(`#reader-selbar`);if(!e)return;let t=re(y(`#reader-manuscript`));if(t.state!==`ok`)return ae();clearTimeout(P.selectionHideTimer),e.dataset.state=`ok`,P.selection={...t,chapterId:P.chapter.id},a(e,t.rect)}function $(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((P.overlapCursor.get(e)??-1)+1)%n.length;P.overlapCursor.set(e,t),r=n[t]}let i=P.annotations.find(e=>e.id===r);i&&q.openEditorForNote(i)}if(y(`#sign-out`).addEventListener(`click`,()=>i.auth.signOut()),y(`#reader-open-books`)?.addEventListener(`click`,()=>{let e=y(`#reader-book-menu`);if(!e)return;let t=e.hidden;e.hidden=!t,y(`#reader-open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),document.querySelectorAll(`[data-reader-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.readerSwitchBook;z(),x(`reader-chapters-dialog`),!(!n||n===v.book?.slug)&&(H({immediate:!0}),t(`reader`,l.user.id,n),window.location.href=ne(window.location.href,{bookSlug:n,mode:`read`}))})}),j.on(document,`click`,e=>{e.target.closest(`.r-book-switch`)||z()}),j.on(document,`keydown`,e=>{e.key===`Escape`&&z(),!(e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||y(`#reader-page`)?.hidden)&&(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),X(P.chapter.number-1)):e.altKey&&e.key===`ArrowRight`&&(e.preventDefault(),y(`#reader-next`)?.click()))}),y(`#start-reading`).addEventListener(`click`,()=>{y(`#reader-intro`).hidden=!0,y(`#reader-page`).hidden=!1,y(`#reader-open-chapters`).hidden=!1,Y(!0);let e=P.chapters.find(e=>e.number===P.progress?.chapter);e&&(P.chapter=e),K(),requestAnimationFrame(()=>U())}),y(`#reader-previous`).addEventListener(`click`,()=>X(P.chapter.number-1)),y(`#reader-next`).addEventListener(`click`,()=>{let e=P.chapters.find(e=>e.number===P.chapter.number+1);e?X(e.number):(y(`#reader-page`).hidden=!0,y(`#reader-finish`).hidden=!1,Y(!1),B(),V(),window.scrollTo({top:0,behavior:`auto`}))}),y(`#reader-finish-chapters`).addEventListener(`click`,()=>{G(),d(`reader-chapters-dialog`)}),y(`#reader-open-chapters`).addEventListener(`click`,()=>{G(),y(`.r-bar`)?.classList.remove(`is-hidden`),d(`reader-chapters-dialog`),requestAnimationFrame(()=>y(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),y(`#reader-open-settings`).addEventListener(`click`,()=>d(`settings-dialog`)),y(`#reader-boss-toggle`)?.addEventListener(`click`,()=>o()),y(`#reader-manuscript`).addEventListener(`click`,$),y(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&$(e)}),y(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||y(`.r-bar`)?.classList.remove(`is-hidden`)}),f(y(`#reader-selbar`)),J=O({prefix:`reader-tts`,manuscriptSelector:`#reader-manuscript`,triggerButtonId:`reader-toggle-tts`,getBlocks:()=>P.blocks,getChapterTitle:()=>{let e=k(P.chapter);return e.name?`${e.label}，${e.name}`:e.label},hasNextChapter:()=>{let e=P.chapters.findIndex(e=>e.id===P.chapter.id);return e>=0&&e<P.chapters.length-1},onNextChapter:()=>{let e=P.chapters.findIndex(e=>e.id===P.chapter.id),t=P.chapters[e+1];t&&X(t.number)},scope:j,showToast:C}),y(`#reader-selbar-speak`)?.addEventListener(`click`,()=>{let e=P.selection?.blockId||null;B(),window.getSelection()?.removeAllRanges(),J.startFromBlock(e)}),y(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===P.chapter.number&&y(`#reader-finish`).hidden)return x(`reader-chapters-dialog`);if(n>Math.max(0,...P.visited)+1){P.pendingChapter=n;let e=P.chapters.find(e=>e.number===n),t=e?k(e).label:`第 ${n} 篇`;y(`#reader-jump-copy`).textContent=`中间还有未读章节，确定直接前往${t}？之后可随时返回当前位置。`,x(`reader-chapters-dialog`),d(`reader-jump-dialog`);return}Z(n)}),y(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=P.pendingChapter;P.pendingChapter=null,x(`reader-jump-dialog`),e&&Z(e)}),c(),te({onBeforeChange:()=>{y(`#reader-page`)?.hidden||H()},onAfterChange:()=>{y(`#reader-page`)?.hidden||U()}}),p(),j.on(document,`selectionchange`,()=>{clearTimeout(P.selectionTimer),P.selectionTimer=setTimeout(Q,90)}),j.on(window,`scroll`,()=>{V();let e=y(`.r-bar`);if(e&&!y(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<P.lastScrollY-4?e.classList.remove(`is-hidden`):t>P.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),P.lastScrollY=t}let t=y(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Q),y(`#reader-page`)?.hidden||(clearTimeout(P.scrollTimer),P.scrollTimer=setTimeout(()=>H(),240))},{passive:!0}),j.on(window,`resize`,()=>{let e=y(`#reader-selbar`);e&&!e.hidden&&Q()}),j.on(window,`pagehide`,()=>H({immediate:!0})),j.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&H({immediate:!0})}),j.addCleanup(()=>{clearTimeout(P.scrollTimer),clearTimeout(P.selectionTimer),clearTimeout(P.selectionHideTimer)}),P.progress){let e=P.chapters.find(e=>e.number===P.progress.chapter);e&&(P.chapter=e),y(`#reader-intro`).hidden=!0,y(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>U())}return q.render(),G(),{dispose:()=>j.dispose()}}export{P as mountReader};