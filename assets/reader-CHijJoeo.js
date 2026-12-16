import{A as e,D as t,E as n,O as r,T as i,_ as a,a as o,b as s,c,d as l,f as u,g as d,h as f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,t as b,u as x,v as S,w as ee,y as C}from"./index-Dy7YxEvZ.js";import{a as w,c as T,i as E,l as D,n as O,t as k}from"./annotations-DUvmrGl1.js";function A({bookTitle:e,hasProgress:n,maskedUserEmail:r}){let i=t(e);return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${n?``:`hidden`}>${h(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          <strong class="r-bar__title stealth-hide">《${i}》</strong>
          <strong class="r-bar__title stealth-only" data-stealth-brand-name>Antigravity</strong>
          <div class="r-bar__actions">
            <button id="reader-boss-toggle" class="stealth-only stealth-boss-btn" type="button" title="一键遮屏（Alt+Q 或双击 Esc）">Alt+Q</button>
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${h(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${h(`mark`)}<span>标记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${S(e)}
        <h1>《${i}》</h1>
        <ol class="r-rules">
          <li>按自己的节奏阅读即可，系统会自动记住进度。</li>
          <li>选中文字可随时划线或写想法，默认仅自己可见。</li>
          <li>阅读期间请勿查阅资料或与他人讨论。</li>
        </ol>
        <button id="start-reading" class="button button--accent button--lg" type="button">${n?`继续阅读`:`开始阅读`}</button>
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
            ${h(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${h(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${S(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">你可以随时查看或补充标记，准备好了再同步给发起人。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${h(`mark`)}<span>查看我的标记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${h(`list`)}<span>返回目录</span></button>
        </div>
      </section>

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${h(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${h(`note`)}<span>写想法</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${h(`close`)}</button></header>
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
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的标记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${h(`close`)}</button></header>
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
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${h(`close`)}</button></header>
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

      ${g(`<footer class="sheet-foot"><span>${t(r)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${s}
    </div>`}function j(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function M({state:r,version:i,member:a,onHideSelbar:o,onMarksChanged:s,onLocateNote:c}){function u(){let e=_(`#reader-notes-list`);if(!e)return;let n=r.annotations.length,i=_(`#reader-note-count`);i&&(i.hidden=n===0,i.textContent=String(n));let a=_(`#reader-open-notes`);a?.setAttribute(`aria-label`,`我的标记，${n} 处${r.notesShared?`，已同步`:``}`),a?.toggleAttribute(`data-shared`,r.notesShared),_(`#reader-notes-sub`).textContent=n?`共 ${n} 处 · ${r.notesShared?`已同步给发起人`:`仅自己可见`}`:`仅自己可见`;let o=new Map(r.chapters.map((e,t)=>[e.id,t])),s=new Map,c=[...r.annotations].sort((e,t)=>(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of c)s.has(e.chapter_id)||s.set(e.chapter_id,[]),s.get(e.chapter_id).push(e);e.innerHTML=[...s.entries()].map(([e,n])=>{let i=r.chapters.find(t=>t.id===e);return`<section class="r-notes__group">
        <h3>${i?t(E(i)):`未知篇目`}</h3>
        ${n.map(e=>{let n=k(e)?``:`<p>${t(e.comment)}</p>`;return`<article class="r-note" data-note-id="${t(e.id)}">
            <blockquote class="quote">${t(e.quote)}</blockquote>
            ${n}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">定位</button><button type="button" data-reader-note-action="edit">${n?`编辑`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${h(`mark`)}<p>暂无标记</p><p class="empty__sub">阅读时选中文字，即可划线或写下想法。</p></div>`;let l=_(`#reader-share-notes`),u=_(`#reader-share-status`);l.disabled=r.notesShared||n===0,l.innerHTML=r.notesShared?`${h(`check`)}<span>已同步</span>`:`同步给发起人`,u.textContent=r.notesShared?`已同步给发起人，后续修改会自动更新。`:`读完后可同步给发起人，之后仍可随时修改。`}function f(e,t=``,n=null){r.editId=n,r.selection=e,_(`#reader-selected-quote`).textContent=e.quote,_(`#reader-note-text`).value=t,_(`#reader-note-error`).textContent=``,_(`#reader-note-error`).dataset.kind=``,_(`#reader-note-title`).textContent=n?`编辑标记`:`写想法`,_(`#reader-delete-note`).hidden=!n,x(`reader-notes-dialog`),o(),d(`reader-note-dialog`),(!n||!l.matches)&&requestAnimationFrame(()=>_(`#reader-note-text`).focus())}function p(e){f(j(e),k(e)?``:e.comment,e.id)}async function m({anchor:t,comment:o,editId:s}){try{let{data:c,error:l}=await e.auth.getSession();if(l||!c.session)return`登录状态已失效，请刷新页面后重试`;r.session=c.session;let u=new AbortController,d=window.setTimeout(()=>u.abort(),15e3);try{let e=await O({base:{versionId:i.id,authorId:r.session.user.id,authorName:a.display_name,category:`其他`,severity:`疑问`,comment:o||`（仅划线）`},anchor:t,kind:o?`review`:`highlight`,editId:s,signal:u.signal});return e.error?n(e.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(d)}}catch(e){return n(e,`网络连接异常，请稍后重试`)}}async function g(t){let{error:r}=await e.from(`annotations`).delete().eq(`id`,t.id);if(r){C(`删除失败：${n(r)}`,`error`);return}await s(),C(`已删除标记`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await m({anchor:j(t),comment:k(t)?``:t.comment,editId:null});if(e)return C(`恢复失败：${e}`,`error`);await s(),C(`已恢复`,`success`)}}})}async function v(){let e=r.selection;if(!e)return;let t=_(`#reader-quick-mark`);t.disabled=!0;let n=await m({anchor:e,comment:``,editId:null});if(t.disabled=!1,n)return C(`划线失败：${n}`,`error`);r.selection=null,window.getSelection()?.removeAllRanges(),o(),await s();let i=[...r.annotations].reverse().find(t=>t.block_id===e.blockId&&t.quote===e.quote&&t.chapter_id===e.chapterId);C(`已划线`,`success`,i?{action:{label:`写想法`,run:()=>p(i)}}:{})}function y(){u(),d(`reader-notes-dialog`)}return _(`#reader-quick-mark`).addEventListener(`click`,v),_(`#reader-mark-selection`).addEventListener(`click`,()=>{r.selection&&f(r.selection,``,null)}),_(`#reader-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=_(`#reader-note-error`),n=_(`#reader-save-note`);if(!r.selection){t.dataset.kind=`error`,t.textContent=`选中的原文已失效，请关闭后重新选择。`;return}n.disabled=!0,n.textContent=`保存中…`,t.dataset.kind=``,t.textContent=``;let i=await m({anchor:r.selection,comment:_(`#reader-note-text`).value.trim(),editId:r.editId});if(n.disabled=!1,n.textContent=`保存`,i){t.dataset.kind=`error`,t.textContent=`保存失败：${i}`;return}let a=!!r.editId;x(`reader-note-dialog`),r.selection=null,r.editId=null,window.getSelection()?.removeAllRanges(),await s(),C(a?`已更新`:`已保存`,`success`)}),_(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&_(`#reader-note-form`).requestSubmit()}),_(`#reader-delete-note`).addEventListener(`click`,()=>{let e=r.annotations.find(e=>e.id===r.editId);x(`reader-note-dialog`),e&&g(e)}),_(`#reader-open-notes`).addEventListener(`click`,y),_(`#reader-finish-notes`).addEventListener(`click`,y),_(`#reader-notes-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,n=e.target.closest(`[data-note-id]`),i=r.annotations.find(e=>e.id===n?.dataset.noteId);if(!(!t||!i)){if(t===`delete`)return g(i);if(t===`edit`)return p(i);x(`reader-notes-dialog`),c(i)}}),_(`#reader-share-notes`).addEventListener(`click`,()=>d(`reader-share-dialog`)),_(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(r.notesShared||r.annotations.length===0)return;let t=_(`#reader-confirm-share`);t.disabled=!0,t.textContent=`同步中…`;let{error:a}=await e.from(`reader_note_shares`).insert({version_id:i.id,user_id:r.session.user.id});if(t.disabled=!1,t.textContent=`确认同步`,a){_(`#reader-share-copy`).textContent=`同步失败：${n(a)}`;return}r.notesShared=!0,x(`reader-share-dialog`),u(),C(`已同步给发起人`,`success`)}),{render:u,openList:y,openEditorForNote:p}}function N(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function P({app:s,session:l,member:h,version:g,chapters:S,onFatal:O}){let j=u(),P={session:l,chapters:S,chapter:S[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function F(){let[t,r]=await Promise.all([e.from(`annotations`).select(`*`).eq(`version_id`,g.id).eq(`author_id`,l.user.id).order(`created_at`),e.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,g.id).eq(`user_id`,l.user.id).maybeSingle()]);return t.error?O(`标记加载失败`,n(t.error)):r.error?O(`状态加载失败`,n(r.error)):(P.annotations=t.data||[],P.notesShared=!!r.data,!0)}let[I,L]=await Promise.all([F(),ee(g.id,l.user.id)]);if(!I)return{dispose:()=>j.dispose()};P.progress=L.progress,P.visited=L.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let R=g.book?.title||`未命名作品`;y(`《${R}》`),s.innerHTML=A({bookTitle:R,hasProgress:!!P.progress,maskedUserEmail:N(l.user?.email)});function z(){clearTimeout(P.selectionHideTimer);let e=_(`#reader-selbar`);e&&(e.hidden=!0)}function B(){clearTimeout(P.selectionHideTimer),P.selectionHideTimer=setTimeout(()=>{let e=_(`#reader-selbar`);e&&(e.hidden=!0),P.selection=null},220)}function V(){let e=_(`.r-progress i`);if(!e)return;let t=_(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${_(`#reader-finish`)&&!_(`#reader-finish`).hidden?1:0})`;return}let n=_(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${m((r-i)/a,0,1).toFixed(4)})`}function H({immediate:e=!1}={}){if(_(`#reader-page`)?.hidden||!P.chapter||!_(`#reader-manuscript`))return;clearTimeout(P.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,n=_(`#reader-manuscript`),r=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],a=r[0]||null;for(let e of r)if(e.getBoundingClientRect().top<=120)a=e;else break;let o=Math.max(1,n.scrollHeight||1),s=m((t-(n.offsetTop||0))/o,0,1);P.progress={chapter:P.chapter.number,blockId:a?.dataset.blockId||null,blockOffset:a?.getBoundingClientRect().top??0,scrollY:t,ratio:s},i(g.id,l.user.id,P.progress,P.visited,{immediate:e})}function U(e=P.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=_(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function W(){return P.annotations.filter(e=>e.chapter_id===P.chapter.id)}function G(){let e=r(P.chapter.content);e[0]?.type===`heading`&&e.shift(),P.blocks=e;let t=W();_(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=D(e,t,e=>k(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function K(){let e=_(`#reader-manuscript`);if(!e||v(e))return;let t=W();for(let e of P.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=D(e,t,e=>k(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function q(){let e=_(`#reader-chapter-grid`);if(!e||!P.chapter)return;let n=new Map;for(let e of P.annotations)n.set(e.chapter_id,(n.get(e.chapter_id)||0)+1);e.innerHTML=P.chapters.map(e=>{let r=e.number===P.chapter.number,i=P.visited.has(e.number),a=r?`当前`:i?`已读`:`未读`,o=w(e),s=o.short.startsWith(`楔子`)?o.short:String(e.number).padStart(2,`0`),c=n.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${r?`current`:i?`read`:`unread`}" ${r?`aria-current="page"`:``} aria-label="${t(o.short)}，${a}${c?`，${c} 处标记`:``}"><span>${t(s)}</span>${c?`<small>${c}</small>`:``}</button>`}).join(``)}function J(){P.visited.add(P.chapter.number);let e=w(P.chapter);_(`#reader-chapter-kicker`).textContent=e.label,_(`#reader-chapter-title`).textContent=e.name||e.label,G();let t=P.chapters.findIndex(e=>e.id===P.chapter.id),n=P.chapters[t+1];_(`#reader-previous`).hidden=t<=0,_(`#reader-next-kicker`).textContent=n?`下一章`:`已至末章`,_(`#reader-next-label`).textContent=n?w(n).label:`完成阅读`,_(`#reader-chapter-label`).textContent=E(P.chapter),_(`#reader-book-pos`).textContent=`${t+1}/${P.chapters.length}`,_(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，现在在${E(P.chapter)}，共 ${P.chapters.length} 篇`),y(`${E(P.chapter)} · 《${R}》`),q(),z(),requestAnimationFrame(V)}let Y=M({state:P,version:g,member:h,onHideSelbar:z,onMarksChanged:async()=>{await F()&&(K(),Y.render(),q())},onLocateNote:e=>{let t=P.chapters.find(t=>t.id===e.chapter_id);t&&(_(`#reader-intro`).hidden=!0,_(`#reader-finish`).hidden=!0,_(`#reader-page`).hidden=!1,_(`#reader-open-chapters`).hidden=!1,P.chapter=t,J(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}});function X(e){let t=P.chapters.find(t=>t.number===e);t&&(_(`#reader-intro`).hidden=!0,_(`#reader-finish`).hidden=!0,_(`#reader-page`).hidden=!1,_(`#reader-open-chapters`).hidden=!1,P.chapter=t,P.visited.add(e),P.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},i(g.id,l.user.id,P.progress,P.visited,{immediate:!0}),J(),Y.render(),window.scrollTo({top:0,behavior:`auto`}),_(`.r-bar`)?.classList.remove(`is-hidden`))}function Z(e){H({immediate:!0}),P.returnPoint=P.progress?{...P.progress}:null,x(`reader-chapters-dialog`),X(e),P.returnPoint&&P.returnPoint.chapter!==e&&C(`已跳到${E(P.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=P.returnPoint;if(!e)return;let t=P.chapters.find(t=>t.number===e.chapter);t&&(P.returnPoint=null,P.chapter=t,P.progress=e,i(g.id,l.user.id,e,P.visited,{immediate:!0}),_(`#reader-finish`).hidden=!0,_(`#reader-page`).hidden=!1,J(),requestAnimationFrame(()=>U(e)))}},duration:6e3,onExpire:()=>{P.returnPoint=null}})}function Q(){if(document.querySelector(`dialog[open]`)||_(`#reader-page`)?.hidden)return;let e=_(`#reader-selbar`);if(!e)return;let t=T(_(`#reader-manuscript`));if(t.state!==`ok`)return B();clearTimeout(P.selectionHideTimer),e.dataset.state=`ok`,P.selection={...t,chapterId:P.chapter.id},a(e,t.rect)}function $(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((P.overlapCursor.get(e)??-1)+1)%n.length;P.overlapCursor.set(e,t),r=n[t]}let i=P.annotations.find(e=>e.id===r);i&&Y.openEditorForNote(i)}if(_(`#sign-out`).addEventListener(`click`,()=>e.auth.signOut()),_(`#start-reading`).addEventListener(`click`,()=>{_(`#reader-intro`).hidden=!0,_(`#reader-page`).hidden=!1,_(`#reader-open-chapters`).hidden=!1;let e=P.chapters.find(e=>e.number===P.progress?.chapter);e&&(P.chapter=e),J(),requestAnimationFrame(()=>U())}),_(`#reader-previous`).addEventListener(`click`,()=>X(P.chapter.number-1)),_(`#reader-next`).addEventListener(`click`,()=>{let e=P.chapters.find(e=>e.number===P.chapter.number+1);e?X(e.number):(_(`#reader-page`).hidden=!0,_(`#reader-finish`).hidden=!1,z(),V(),window.scrollTo({top:0,behavior:`auto`}))}),_(`#reader-finish-chapters`).addEventListener(`click`,()=>{q(),d(`reader-chapters-dialog`)}),_(`#reader-open-chapters`).addEventListener(`click`,()=>{q(),_(`.r-bar`)?.classList.remove(`is-hidden`),d(`reader-chapters-dialog`),requestAnimationFrame(()=>_(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),_(`#reader-open-settings`).addEventListener(`click`,()=>d(`settings-dialog`)),_(`#reader-boss-toggle`)?.addEventListener(`click`,()=>o()),_(`#reader-manuscript`).addEventListener(`click`,$),_(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&$(e)}),_(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||_(`.r-bar`)?.classList.remove(`is-hidden`)}),f(_(`#reader-selbar`)),_(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===P.chapter.number&&_(`#reader-finish`).hidden)return x(`reader-chapters-dialog`);if(n>Math.max(0,...P.visited)+1){P.pendingChapter=n;let e=P.chapters.find(e=>e.number===n),t=e?w(e).label:`第 ${n} 篇`;_(`#reader-jump-copy`).textContent=`中间还有未读章节，确定直接前往${t}？之后可随时返回当前位置。`,x(`reader-chapters-dialog`),d(`reader-jump-dialog`);return}Z(n)}),_(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=P.pendingChapter;P.pendingChapter=null,x(`reader-jump-dialog`),e&&Z(e)}),c(),b({onBeforeChange:()=>{_(`#reader-page`)?.hidden||H()},onAfterChange:()=>{_(`#reader-page`)?.hidden||U()}}),p(),j.on(document,`selectionchange`,()=>{clearTimeout(P.selectionTimer),P.selectionTimer=setTimeout(Q,90)}),j.on(window,`scroll`,()=>{V();let e=_(`.r-bar`);if(e&&!_(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<P.lastScrollY-4?e.classList.remove(`is-hidden`):t>P.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),P.lastScrollY=t}let t=_(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Q),_(`#reader-page`)?.hidden||(clearTimeout(P.scrollTimer),P.scrollTimer=setTimeout(()=>H(),240))},{passive:!0}),j.on(window,`resize`,()=>{let e=_(`#reader-selbar`);e&&!e.hidden&&Q()}),j.on(window,`pagehide`,()=>H({immediate:!0})),j.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&H({immediate:!0})}),j.addCleanup(()=>{clearTimeout(P.scrollTimer),clearTimeout(P.selectionTimer),clearTimeout(P.selectionHideTimer)}),P.progress){let e=P.chapters.find(e=>e.number===P.progress.chapter);e&&(P.chapter=e),_(`#reader-intro`).hidden=!0,_(`#reader-page`).hidden=!1,J(),requestAnimationFrame(()=>U())}return Y.render(),q(),{dispose:()=>j.dispose()}}export{P as mountReader};