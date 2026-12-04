import{C as e,D as t,S as n,T as r,_ as i,a,c as o,d as s,f as c,g as l,h as u,l as d,m as f,n as p,o as m,p as h,r as g,s as _,t as v,u as y,w as b,x}from"./index-BJffgJbJ.js";import{a as S,c as C,i as w,l as T,n as E,t as D}from"./annotations-DNwQdOlL.js";function O({bookTitle:e,hasProgress:t,maskedUserEmail:n}){let r=b(e);return`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${t?``:`hidden`}>${s(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          <strong class="r-bar__title">《${r}》</strong>
          <div class="r-bar__actions">
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${s(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${s(`mark`)}<span>标记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${u(e)}
        <h1>《${r}》</h1>
        <ol class="r-rules">
          <li>按自己的节奏阅读即可，系统会自动记住进度。</li>
          <li>选中文字可随时划线或写想法，默认仅自己可见。</li>
          <li>阅读期间请勿查阅资料或与他人讨论。</li>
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
            ${s(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${s(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${u(e)}
        <h1>全文完</h1>
        <p class="r-finish__p">你可以随时查看或补充标记，准备好了再同步给发起人。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${s(`mark`)}<span>查看我的标记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${s(`list`)}<span>返回目录</span></button>
        </div>
      </section>

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${s(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${s(`note`)}<span>写想法</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${s(`close`)}</button></header>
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
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的标记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${s(`close`)}</button></header>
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
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${s(`close`)}</button></header>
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

      ${p(`<footer class="sheet-foot"><span>${b(n)}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${i}
    </div>`}function k(e){return{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id}}function A({state:n,version:r,member:i,onHideSelbar:a,onMarksChanged:c,onLocateNote:u}){function d(){let e=g(`#reader-notes-list`);if(!e)return;let t=n.annotations.length,r=g(`#reader-note-count`);r&&(r.hidden=t===0,r.textContent=String(t));let i=g(`#reader-open-notes`);i?.setAttribute(`aria-label`,`我的标记，${t} 处${n.notesShared?`，已同步`:``}`),i?.toggleAttribute(`data-shared`,n.notesShared),g(`#reader-notes-sub`).textContent=t?`共 ${t} 处 · ${n.notesShared?`已同步给发起人`:`仅自己可见`}`:`仅自己可见`;let a=new Map(n.chapters.map((e,t)=>[e.id,t])),o=new Map,c=[...n.annotations].sort((e,t)=>(a.get(e.chapter_id)??0)-(a.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at)));for(let e of c)o.has(e.chapter_id)||o.set(e.chapter_id,[]),o.get(e.chapter_id).push(e);e.innerHTML=[...o.entries()].map(([e,t])=>{let r=n.chapters.find(t=>t.id===e);return`<section class="r-notes__group">
        <h3>${r?b(w(r)):`未知篇目`}</h3>
        ${t.map(e=>{let t=D(e)?``:`<p>${b(e.comment)}</p>`;return`<article class="r-note" data-note-id="${b(e.id)}">
            <blockquote class="quote">${b(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">定位</button><button type="button" data-reader-note-action="edit">${t?`编辑`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${s(`mark`)}<p>暂无标记</p><p class="empty__sub">阅读时选中文字，即可划线或写下想法。</p></div>`;let l=g(`#reader-share-notes`),u=g(`#reader-share-status`);l.disabled=n.notesShared||t===0,l.innerHTML=n.notesShared?`${s(`check`)}<span>已同步</span>`:`同步给发起人`,u.textContent=n.notesShared?`已同步给发起人，后续修改会自动更新。`:`读完后可同步给发起人，之后仍可随时修改。`}function f(e,t=``,r=null){n.editId=r,n.selection=e,g(`#reader-selected-quote`).textContent=e.quote,g(`#reader-note-text`).value=t,g(`#reader-note-error`).textContent=``,g(`#reader-note-error`).dataset.kind=``,g(`#reader-note-title`).textContent=r?`编辑标记`:`写想法`,g(`#reader-delete-note`).hidden=!r,_(`reader-notes-dialog`),a(),h(`reader-note-dialog`),(!r||!o.matches)&&requestAnimationFrame(()=>g(`#reader-note-text`).focus())}function p(e){f(k(e),D(e)?``:e.comment,e.id)}async function m({anchor:a,comment:o,editId:s}){try{let{data:c,error:l}=await t.auth.getSession();if(l||!c.session)return`登录状态已失效，请刷新页面后重试`;n.session=c.session;let u=new AbortController,d=window.setTimeout(()=>u.abort(),15e3);try{let t=await E({base:{versionId:r.id,authorId:n.session.user.id,authorName:i.display_name,category:`其他`,severity:`疑问`,comment:o||`（仅划线）`},anchor:a,kind:o?`review`:`highlight`,editId:s,signal:u.signal});return t.error?e(t.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(d)}}catch(t){return e(t,`网络连接异常，请稍后重试`)}}async function v(n){let{error:r}=await t.from(`annotations`).delete().eq(`id`,n.id);if(r){l(`删除失败：${e(r)}`,`error`);return}await c(),l(`已删除标记`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let e=await m({anchor:k(n),comment:D(n)?``:n.comment,editId:null});if(e)return l(`恢复失败：${e}`,`error`);await c(),l(`已恢复`,`success`)}}})}async function y(){let e=n.selection;if(!e)return;let t=g(`#reader-quick-mark`);t.disabled=!0;let r=await m({anchor:e,comment:``,editId:null});if(t.disabled=!1,r)return l(`划线失败：${r}`,`error`);n.selection=null,window.getSelection()?.removeAllRanges(),a(),await c();let i=[...n.annotations].reverse().find(t=>t.block_id===e.blockId&&t.quote===e.quote&&t.chapter_id===e.chapterId);l(`已划线`,`success`,i?{action:{label:`写想法`,run:()=>p(i)}}:{})}function x(){d(),h(`reader-notes-dialog`)}return g(`#reader-quick-mark`).addEventListener(`click`,y),g(`#reader-mark-selection`).addEventListener(`click`,()=>{n.selection&&f(n.selection,``,null)}),g(`#reader-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=g(`#reader-note-error`),r=g(`#reader-save-note`);if(!n.selection){t.dataset.kind=`error`,t.textContent=`选中的原文已失效，请关闭后重新选择。`;return}r.disabled=!0,r.textContent=`保存中…`,t.dataset.kind=``,t.textContent=``;let i=await m({anchor:n.selection,comment:g(`#reader-note-text`).value.trim(),editId:n.editId});if(r.disabled=!1,r.textContent=`保存`,i){t.dataset.kind=`error`,t.textContent=`保存失败：${i}`;return}let a=!!n.editId;_(`reader-note-dialog`),n.selection=null,n.editId=null,window.getSelection()?.removeAllRanges(),await c(),l(a?`已更新`:`已保存`,`success`)}),g(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&g(`#reader-note-form`).requestSubmit()}),g(`#reader-delete-note`).addEventListener(`click`,()=>{let e=n.annotations.find(e=>e.id===n.editId);_(`reader-note-dialog`),e&&v(e)}),g(`#reader-open-notes`).addEventListener(`click`,x),g(`#reader-finish-notes`).addEventListener(`click`,x),g(`#reader-notes-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,r=e.target.closest(`[data-note-id]`),i=n.annotations.find(e=>e.id===r?.dataset.noteId);if(!(!t||!i)){if(t===`delete`)return v(i);if(t===`edit`)return p(i);_(`reader-notes-dialog`),u(i)}}),g(`#reader-share-notes`).addEventListener(`click`,()=>h(`reader-share-dialog`)),g(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(n.notesShared||n.annotations.length===0)return;let i=g(`#reader-confirm-share`);i.disabled=!0,i.textContent=`同步中…`;let{error:a}=await t.from(`reader_note_shares`).insert({version_id:r.id,user_id:n.session.user.id});if(i.disabled=!1,i.textContent=`确认同步`,a){g(`#reader-share-copy`).textContent=`同步失败：${e(a)}`;return}n.notesShared=!0,_(`reader-share-dialog`),d(),l(`已同步给发起人`,`success`)}),{render:d,openList:x,openEditorForNote:p}}function j(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function M({app:i,session:o,member:s,version:u,chapters:p,onFatal:E}){let k=d(),M={session:o,chapters:p,chapter:p[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function N(){let[n,r]=await Promise.all([t.from(`annotations`).select(`*`).eq(`version_id`,u.id).eq(`author_id`,o.user.id).order(`created_at`),t.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,u.id).eq(`user_id`,o.user.id).maybeSingle()]);return n.error?E(`标记加载失败`,e(n.error)):r.error?E(`状态加载失败`,e(r.error)):(M.annotations=n.data||[],M.notesShared=!!r.data,!0)}let[P,F]=await Promise.all([N(),x(u.id,o.user.id)]);if(!P)return{dispose:()=>k.dispose()};M.progress=F.progress,M.visited=F.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let I=u.book?.title||`未命名作品`;document.title=`《${I}》`,i.innerHTML=O({bookTitle:I,hasProgress:!!M.progress,maskedUserEmail:j(o.user?.email)});function L(){clearTimeout(M.selectionHideTimer);let e=g(`#reader-selbar`);e&&(e.hidden=!0)}function R(){clearTimeout(M.selectionHideTimer),M.selectionHideTimer=setTimeout(()=>{let e=g(`#reader-selbar`);e&&(e.hidden=!0),M.selection=null},220)}function z(){let e=g(`.r-progress i`);if(!e)return;let t=g(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${g(`#reader-finish`)&&!g(`#reader-finish`).hidden?1:0})`;return}let n=g(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${m((r-i)/a,0,1).toFixed(4)})`}function B({immediate:e=!1}={}){if(g(`#reader-page`)?.hidden||!M.chapter||!g(`#reader-manuscript`))return;clearTimeout(M.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,r=g(`#reader-manuscript`),i=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],a=i[0]||null;for(let e of i)if(e.getBoundingClientRect().top<=120)a=e;else break;let s=Math.max(1,r.scrollHeight||1),c=m((t-(r.offsetTop||0))/s,0,1);M.progress={chapter:M.chapter.number,blockId:a?.dataset.blockId||null,blockOffset:a?.getBoundingClientRect().top??0,scrollY:t,ratio:c},n(u.id,o.user.id,M.progress,M.visited,{immediate:e})}function V(e=M.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80;window.scrollTo({top:Math.max(0,window.scrollY+t.getBoundingClientRect().top-n),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=g(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function H(){return M.annotations.filter(e=>e.chapter_id===M.chapter.id)}function U(){let e=r(M.chapter.content);e[0]?.type===`heading`&&e.shift(),M.blocks=e;let t=H();g(`#reader-manuscript`).innerHTML=e.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=T(e,t,e=>D(e)?``:`hl--noted`);return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${n}>`}).join(``)}function W(){let e=g(`#reader-manuscript`);if(!e||y(e))return;let t=H();for(let e of M.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=T(e,t,e=>D(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function G(){let e=g(`#reader-chapter-grid`);if(!e||!M.chapter)return;let t=new Map;for(let e of M.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=M.chapters.map(e=>{let n=e.number===M.chapter.number,r=M.visited.has(e.number),i=n?`当前`:r?`已读`:`未读`,a=S(e),o=a.short.startsWith(`楔子`)?a.short:String(e.number).padStart(2,`0`),s=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${n?`current`:r?`read`:`unread`}" ${n?`aria-current="page"`:``} aria-label="${b(a.short)}，${i}${s?`，${s} 处标记`:``}"><span>${b(o)}</span>${s?`<small>${s}</small>`:``}</button>`}).join(``)}function K(){M.visited.add(M.chapter.number);let e=S(M.chapter);g(`#reader-chapter-kicker`).textContent=e.label,g(`#reader-chapter-title`).textContent=e.name||e.label,U();let t=M.chapters.findIndex(e=>e.id===M.chapter.id),n=M.chapters[t+1];g(`#reader-previous`).hidden=t<=0,g(`#reader-next-kicker`).textContent=n?`下一章`:`已至末章`,g(`#reader-next-label`).textContent=n?S(n).label:`完成阅读`,g(`#reader-chapter-label`).textContent=w(M.chapter),g(`#reader-book-pos`).textContent=`${t+1}/${M.chapters.length}`,g(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，现在在${w(M.chapter)}，共 ${M.chapters.length} 篇`),document.title=`${w(M.chapter)} · 《${I}》`,G(),L(),requestAnimationFrame(z)}let q=A({state:M,version:u,member:s,onHideSelbar:L,onMarksChanged:async()=>{await N()&&(W(),q.render(),G())},onLocateNote:e=>{let t=M.chapters.find(t=>t.id===e.chapter_id);t&&(g(`#reader-intro`).hidden=!0,g(`#reader-finish`).hidden=!0,g(`#reader-page`).hidden=!1,g(`#reader-open-chapters`).hidden=!1,M.chapter=t,K(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}))}});function J(e){let t=M.chapters.find(t=>t.number===e);t&&(g(`#reader-intro`).hidden=!0,g(`#reader-finish`).hidden=!0,g(`#reader-page`).hidden=!1,g(`#reader-open-chapters`).hidden=!1,M.chapter=t,M.visited.add(e),M.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},n(u.id,o.user.id,M.progress,M.visited,{immediate:!0}),K(),q.render(),window.scrollTo({top:0,behavior:`auto`}),g(`.r-bar`)?.classList.remove(`is-hidden`))}function Y(e){B({immediate:!0}),M.returnPoint=M.progress?{...M.progress}:null,_(`reader-chapters-dialog`),J(e),M.returnPoint&&M.returnPoint.chapter!==e&&l(`已跳到${w(M.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=M.returnPoint;if(!e)return;let t=M.chapters.find(t=>t.number===e.chapter);t&&(M.returnPoint=null,M.chapter=t,M.progress=e,n(u.id,o.user.id,e,M.visited,{immediate:!0}),g(`#reader-finish`).hidden=!0,g(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>V(e)))}},duration:6e3,onExpire:()=>{M.returnPoint=null}})}function X(){if(document.querySelector(`dialog[open]`)||g(`#reader-page`)?.hidden)return;let e=g(`#reader-selbar`);if(!e)return;let t=C(g(`#reader-manuscript`));if(t.state!==`ok`)return R();clearTimeout(M.selectionHideTimer),e.dataset.state=`ok`,M.selection={...t,chapterId:M.chapter.id},f(e,t.rect)}function Z(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((M.overlapCursor.get(e)??-1)+1)%n.length;M.overlapCursor.set(e,t),r=n[t]}let i=M.annotations.find(e=>e.id===r);i&&q.openEditorForNote(i)}if(g(`#sign-out`).addEventListener(`click`,()=>t.auth.signOut()),g(`#start-reading`).addEventListener(`click`,()=>{g(`#reader-intro`).hidden=!0,g(`#reader-page`).hidden=!1,g(`#reader-open-chapters`).hidden=!1;let e=M.chapters.find(e=>e.number===M.progress?.chapter);e&&(M.chapter=e),K(),requestAnimationFrame(()=>V())}),g(`#reader-previous`).addEventListener(`click`,()=>J(M.chapter.number-1)),g(`#reader-next`).addEventListener(`click`,()=>{let e=M.chapters.find(e=>e.number===M.chapter.number+1);e?J(e.number):(g(`#reader-page`).hidden=!0,g(`#reader-finish`).hidden=!1,L(),z(),window.scrollTo({top:0,behavior:`auto`}))}),g(`#reader-finish-chapters`).addEventListener(`click`,()=>{G(),h(`reader-chapters-dialog`)}),g(`#reader-open-chapters`).addEventListener(`click`,()=>{G(),g(`.r-bar`)?.classList.remove(`is-hidden`),h(`reader-chapters-dialog`),requestAnimationFrame(()=>g(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),g(`#reader-open-settings`).addEventListener(`click`,()=>h(`settings-dialog`)),g(`#reader-manuscript`).addEventListener(`click`,Z),g(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&Z(e)}),g(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||g(`.r-bar`)?.classList.remove(`is-hidden`)}),c(g(`#reader-selbar`)),g(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===M.chapter.number&&g(`#reader-finish`).hidden)return _(`reader-chapters-dialog`);if(n>Math.max(0,...M.visited)+1){M.pendingChapter=n;let e=M.chapters.find(e=>e.number===n),t=e?S(e).label:`第 ${n} 篇`;g(`#reader-jump-copy`).textContent=`中间还有未读章节，确定直接前往${t}？之后可随时返回当前位置。`,_(`reader-chapters-dialog`),h(`reader-jump-dialog`);return}Y(n)}),g(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=M.pendingChapter;M.pendingChapter=null,_(`reader-jump-dialog`),e&&Y(e)}),a(),v({onBeforeChange:()=>{g(`#reader-page`)?.hidden||B()},onAfterChange:()=>{g(`#reader-page`)?.hidden||V()}}),k.on(document,`selectionchange`,()=>{clearTimeout(M.selectionTimer),M.selectionTimer=setTimeout(X,90)}),k.on(window,`scroll`,()=>{z();let e=g(`.r-bar`);if(e&&!g(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<M.lastScrollY-4?e.classList.remove(`is-hidden`):t>M.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),M.lastScrollY=t}let t=g(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(X),g(`#reader-page`)?.hidden||(clearTimeout(M.scrollTimer),M.scrollTimer=setTimeout(()=>B(),240))},{passive:!0}),k.on(window,`resize`,()=>{let e=g(`#reader-selbar`);e&&!e.hidden&&X()}),k.on(window,`pagehide`,()=>B({immediate:!0})),k.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&B({immediate:!0})}),k.addCleanup(()=>{clearTimeout(M.scrollTimer),clearTimeout(M.selectionTimer),clearTimeout(M.selectionHideTimer)}),M.progress){let e=M.chapters.find(e=>e.number===M.progress.chapter);e&&(M.chapter=e),g(`#reader-intro`).hidden=!0,g(`#reader-page`).hidden=!1,K(),requestAnimationFrame(()=>V())}return q.render(),G(),{dispose:()=>k.dispose()}}export{M as mountReader};