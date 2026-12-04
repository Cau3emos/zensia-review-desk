import{S as e,_ as t,a as n,b as r,c as i,d as a,f as o,g as s,h as c,l,m as ee,n as u,o as d,p as f,r as p,s as m,t as h,u as te,v as ne,w as g,x as _,y as v}from"./index-hQ7HWnWQ.js";import{a as y,c as re,l as b,n as x,o as ie,r as S}from"./chapters-B-_x0Ein.js";function ae(e=``){let[t,n]=e.split(`@`);return n?`${t.slice(0,2)}${t.length>2?`…`:``}@${n}`:e}async function C({app:C,session:w,member:T,version:E,chapters:D,onFatal:O}){let k=l(),A={session:w,member:T,version:E,chapters:D,chapter:D[0],blocks:[],annotations:[],notesShared:!1,progress:null,visited:new Set,selection:null,editId:null,pendingChapter:null,returnPoint:null,lastScrollY:0,scrollTimer:null,selectionTimer:null,selectionHideTimer:null,overlapCursor:new Map};async function j(){let[e,t]=await Promise.all([g.from(`annotations`).select(`*`).eq(`version_id`,E.id).eq(`author_id`,w.user.id).order(`created_at`),g.from(`reader_note_shares`).select(`shared_at`).eq(`version_id`,E.id).eq(`user_id`,w.user.id).maybeSingle()]);return e.error?O(`标记加载失败`,r(e.error)):t.error?O(`状态加载失败`,r(t.error)):(A.annotations=e.data||[],A.notesShared=!!t.data,!0)}let[M,N]=await Promise.all([j(),ne(E.id,w.user.id)]);if(!M)return{dispose:()=>k.dispose()};A.progress=N.progress,A.visited=N.visited,document.body.dataset.mode=`read`,`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let P=E.book?.title||`未命名作品`,F=_(P);document.title=`《${P}》`,C.innerHTML=`
    <div class="reader">
      <header class="r-bar">
        <div class="r-bar__inner">
          <button id="reader-open-chapters" class="chip" type="button" aria-haspopup="dialog" ${A.progress?``:`hidden`}>${a(`list`)}<span id="reader-chapter-label"></span><small id="reader-book-pos"></small></button>
          <strong class="r-bar__title">《${F}》</strong>
          <div class="r-bar__actions">
            <button id="reader-open-settings" class="icon-button" type="button" aria-haspopup="dialog" aria-label="阅读设置">${a(`type`)}</button>
            <button id="reader-open-notes" class="chip" type="button" aria-haspopup="dialog">${a(`mark`)}<span>标记</span><b id="reader-note-count" hidden></b></button>
          </div>
        </div>
        <div class="r-progress" aria-hidden="true"><i></i></div>
      </header>

      <section id="reader-intro" class="r-intro">
        ${c(P)}
        <h1>《${F}》</h1>
        <ol class="r-rules">
          <li>按自己的节奏阅读即可，系统会自动记住进度。</li>
          <li>选中文字可随时划线或写想法，默认仅自己可见。</li>
          <li>阅读期间请勿查阅资料或与他人讨论。</li>
        </ol>
        <button id="start-reading" class="button button--accent button--lg" type="button">${A.progress?`继续阅读`:`开始阅读`}</button>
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
            ${a(`right`)}
          </button>
          <button id="reader-previous" class="text-button" type="button">${a(`left`)}<span>上一章</span></button>
        </nav>
      </section>

      <section id="reader-finish" class="r-intro r-finish" hidden>
        ${c(P)}
        <h1>全文完</h1>
        <p class="r-finish__p">你可以随时查看或补充标记，准备好了再同步给发起人。</p>
        <div class="r-finish__actions">
          <button id="reader-finish-notes" class="button button--accent" type="button">${a(`mark`)}<span>查看我的标记</span></button>
          <button id="reader-finish-chapters" class="button" type="button">${a(`list`)}<span>返回目录</span></button>
        </div>
      </section>

      <div id="reader-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="reader-quick-mark" type="button" data-for="ok">${a(`mark`)}<span>划线</span></button>
        <button id="reader-mark-selection" type="button" data-for="ok">${a(`note`)}<span>写想法</span></button>
      </div>

      <dialog id="reader-note-dialog" class="sheet sheet--compact" aria-labelledby="reader-note-title">
        <form id="reader-note-form" class="sheet-body">
          <header class="sheet-head"><h2 id="reader-note-title">写想法</h2><button type="button" class="icon-button" data-close aria-label="关闭">${a(`close`)}</button></header>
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
          <header class="sheet-head"><div><h2 id="reader-notes-title">我的标记</h2><p id="reader-notes-sub" class="sheet-sub"></p></div><button type="button" class="icon-button" data-close aria-label="关闭">${a(`close`)}</button></header>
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
          <header class="sheet-head"><h2 id="reader-chapters-title">目录</h2><button type="button" class="icon-button" data-close aria-label="关闭">${a(`close`)}</button></header>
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

      ${u(`<footer class="sheet-foot"><span>${_(ae(w.user?.email))}</span><button id="sign-out" class="text-button text-button--danger" type="button">退出登录</button></footer>`)}
      ${t}
    </div>`;function I(){return A.annotations.filter(e=>e.chapter_id===A.chapter.id)}function L(){clearTimeout(A.selectionHideTimer);let e=p(`#reader-selbar`);e&&(e.hidden=!0)}function oe(){clearTimeout(A.selectionHideTimer),A.selectionHideTimer=setTimeout(()=>{let e=p(`#reader-selbar`);e&&(e.hidden=!0),A.selection=null},220)}function R(){let e=p(`.r-progress i`);if(!e)return;let t=p(`#reader-page`);if(!t||t.hidden){e.style.transform=`scaleX(${p(`#reader-finish`)&&!p(`#reader-finish`).hidden?1:0})`;return}let n=p(`#reader-manuscript`),r=document.scrollingElement?.scrollTop??window.scrollY,i=n.offsetTop-window.innerHeight*.25,a=Math.max(1,n.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${d((r-i)/a,0,1).toFixed(4)})`}function z({immediate:e=!1}={}){if(p(`#reader-page`)?.hidden||!A.chapter||!p(`#reader-manuscript`))return;clearTimeout(A.scrollTimer);let t=document.scrollingElement?.scrollTop??window.scrollY,n=p(`#reader-manuscript`),r=[...document.querySelectorAll(`#reader-manuscript [data-block-id]`)],i=r[0]||null;for(let e of r)if(e.getBoundingClientRect().top<=120)i=e;else break;let a=Math.max(1,n.scrollHeight||1),o=d((t-(n.offsetTop||0))/a,0,1);A.progress={chapter:A.chapter.number,blockId:i?.dataset.blockId||null,blockOffset:i?.getBoundingClientRect().top??0,scrollY:t,ratio:o},v(E.id,w.user.id,A.progress,A.visited,{immediate:e})}function B(e=A.progress){if(!e)return;let t=e.blockId?document.getElementById(e.blockId):null;if(t){let n=Number.isFinite(e.blockOffset)?e.blockOffset:80,r=window.scrollY+t.getBoundingClientRect().top-n;window.scrollTo({top:Math.max(0,r),behavior:`auto`});return}if(Number.isFinite(e.scrollY)){window.scrollTo({top:e.scrollY,behavior:`auto`});return}let n=p(`#reader-manuscript`);window.scrollTo({top:(n?.offsetTop||0)+(n?.scrollHeight||0)*(e.ratio||0),behavior:`auto`})}function se(){let t=e(A.chapter.content);t[0]?.type===`heading`&&t.shift(),A.blocks=t;let n=I();p(`#reader-manuscript`).innerHTML=t.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let t=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`,{html:r,matchedCount:i}=b(e,n,e=>y(e)?``:`hl--noted`);return`<${t} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="${i>0}">${r}</${t}>`}).join(``)}function V(){let e=p(`#reader-manuscript`);if(!e||te(e))return;let t=I();for(let e of A.blocks){if(e.type===`divider`)continue;let n=document.getElementById(e.id);if(!n)continue;let{html:r,matchedCount:i}=b(e,t,e=>y(e)?``:`hl--noted`);n.innerHTML!==r&&(n.innerHTML=r),n.dataset.noted=String(i>0)}}function H(){A.visited.add(A.chapter.number);let e=S(A.chapter);p(`#reader-chapter-kicker`).textContent=e.label,p(`#reader-chapter-title`).textContent=e.name||e.label,se();let t=A.chapters.findIndex(e=>e.id===A.chapter.id),n=A.chapters[t+1];p(`#reader-previous`).hidden=t<=0,p(`#reader-next-kicker`).textContent=n?`下一章`:`已至末章`,p(`#reader-next-label`).textContent=n?S(n).label:`完成阅读`,p(`#reader-chapter-label`).textContent=x(A.chapter),p(`#reader-book-pos`).textContent=`${t+1}/${A.chapters.length}`,p(`#reader-open-chapters`).setAttribute(`aria-label`,`打开目录，现在在${x(A.chapter)}，共 ${A.chapters.length} 篇`),document.title=`${x(A.chapter)} · 《${P}》`,W(),L(),requestAnimationFrame(R)}function U(e){let t=A.chapters.find(t=>t.number===e);t&&(p(`#reader-intro`).hidden=!0,p(`#reader-finish`).hidden=!0,p(`#reader-page`).hidden=!1,p(`#reader-open-chapters`).hidden=!1,A.chapter=t,A.visited.add(e),A.progress={chapter:e,blockId:null,blockOffset:0,scrollY:0,ratio:0},v(E.id,w.user.id,A.progress,A.visited,{immediate:!0}),H(),G(),window.scrollTo({top:0,behavior:`auto`}),p(`.r-bar`)?.classList.remove(`is-hidden`))}function W(){let e=p(`#reader-chapter-grid`);if(!e||!A.chapter)return;let t=new Map;for(let e of A.annotations)t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);e.innerHTML=A.chapters.map(e=>{let n=e.number===A.chapter.number,r=A.visited.has(e.number),i=n?`当前`:r?`已读`:`未读`,a=S(e),o=a.short.startsWith(`楔子`)?a.short:String(e.number).padStart(2,`0`),s=t.get(e.id)||0;return`<button type="button" data-reader-chapter="${e.number}" data-state="${n?`current`:r?`read`:`unread`}" ${n?`aria-current="page"`:``} aria-label="${_(a.short)}，${i}${s?`，${s} 处标记`:``}"><span>${_(o)}</span>${s?`<small>${s}</small>`:``}</button>`}).join(``)}function G(){let e=p(`#reader-notes-list`);if(!e)return;let t=A.annotations.length,n=p(`#reader-note-count`);n&&(n.hidden=t===0,n.textContent=String(t));let r=p(`#reader-open-notes`);r?.setAttribute(`aria-label`,`我的标记，${t} 处${A.notesShared?`，已同步`:``}`),r?.toggleAttribute(`data-shared`,A.notesShared),p(`#reader-notes-sub`).textContent=t?`共 ${t} 处 · ${A.notesShared?`已同步给发起人`:`仅自己可见`}`:`仅自己可见`;let i=new Map(A.chapters.map((e,t)=>[e.id,t])),o=new Map;for(let e of[...A.annotations].sort((e,t)=>(i.get(e.chapter_id)??0)-(i.get(t.chapter_id)??0)||String(e.created_at).localeCompare(String(t.created_at))))o.has(e.chapter_id)||o.set(e.chapter_id,[]),o.get(e.chapter_id).push(e);e.innerHTML=[...o.entries()].map(([e,t])=>{let n=A.chapters.find(t=>t.id===e);return`<section class="r-notes__group">
        <h3>${n?_(x(n)):`未知篇目`}</h3>
        ${t.map(e=>{let t=y(e)?``:`<p>${_(e.comment)}</p>`;return`<article class="r-note" data-note-id="${_(e.id)}">
            <blockquote class="quote">${_(e.quote)}</blockquote>
            ${t}
            <div class="r-note__actions"><button type="button" data-reader-note-action="locate">定位</button><button type="button" data-reader-note-action="edit">${t?`编辑`:`写想法`}</button><button type="button" data-reader-note-action="delete">删除</button></div>
          </article>`}).join(``)}
      </section>`}).join(``)||`<div class="empty">${a(`mark`)}<p>暂无标记</p><p class="empty__sub">阅读时选中文字，即可划线或写下想法。</p></div>`;let s=p(`#reader-share-notes`),c=p(`#reader-share-status`);s.disabled=A.notesShared||t===0,s.innerHTML=A.notesShared?`${a(`check`)}<span>已同步</span>`:`同步给发起人`,c.textContent=A.notesShared?`已同步给发起人，后续修改会自动更新。`:`读完后可同步给发起人，之后仍可随时修改。`}async function K(){await j()&&(V(),G(),W())}function q(e,t=``,n=null){A.editId=n,A.selection=e,p(`#reader-selected-quote`).textContent=e.quote,p(`#reader-note-text`).value=t,p(`#reader-note-error`).textContent=``,p(`#reader-note-error`).dataset.kind=``,p(`#reader-note-title`).textContent=n?`编辑标记`:`写想法`,p(`#reader-delete-note`).hidden=!n,m(`reader-notes-dialog`),L(),f(`reader-note-dialog`),(!n||!i.matches)&&requestAnimationFrame(()=>p(`#reader-note-text`).focus())}function J(e){q({quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id},y(e)?``:e.comment,e.id)}async function Y({anchor:e,comment:t,editId:n}){try{let{data:i,error:a}=await g.auth.getSession();if(a||!i.session)return`登录状态已失效，请刷新页面后重试`;A.session=i.session;let o=new AbortController,s=window.setTimeout(()=>o.abort(),15e3);try{let i=await ie({base:{versionId:E.id,authorId:A.session.user.id,authorName:T.display_name,category:`其他`,severity:`疑问`,comment:t||`（仅划线）`},anchor:e,kind:t?`review`:`highlight`,editId:n,signal:o.signal});return i.error?r(i.error,`网络连接异常，请稍后重试`):null}finally{window.clearTimeout(s)}}catch(e){return r(e,`网络连接异常，请稍后重试`)}}async function X(e){let{error:t}=await g.from(`annotations`).delete().eq(`id`,e.id);if(t){s(`删除失败：${r(t)}`,`error`);return}await K(),s(`已删除标记`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await Y({anchor:{quote:e.quote,blockId:e.block_id,endBlockId:e.end_block_id||e.block_id,startOffset:e.start_offset,endOffset:e.end_offset,prefix:e.prefix,suffix:e.suffix,chapterId:e.chapter_id},comment:y(e)?``:e.comment,editId:null});if(t)return s(`恢复失败：${t}`,`error`);await K(),s(`已恢复`,`success`)}}})}function Z(){if(document.querySelector(`dialog[open]`)||p(`#reader-page`)?.hidden)return;let e=p(`#reader-selbar`);if(!e)return;let t=re(p(`#reader-manuscript`));if(t.state!==`ok`){oe();return}clearTimeout(A.selectionHideTimer),e.dataset.state=`ok`,A.selection={...t,chapterId:A.chapter.id},ee(e,t.rect)}function Q(e){let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((A.overlapCursor.get(e)??-1)+1)%n.length;A.overlapCursor.set(e,t),r=n[t]}let i=A.annotations.find(e=>e.id===r);i&&J(i)}function $(e){z({immediate:!0}),A.returnPoint=A.progress?{...A.progress}:null,m(`reader-chapters-dialog`),U(e),A.returnPoint&&A.returnPoint.chapter!==e&&s(`已跳到${x(A.chapter)}`,``,{action:{label:`回到刚才`,run:()=>{let e=A.returnPoint;if(!e)return;let t=A.chapters.find(t=>t.number===e.chapter);t&&(A.returnPoint=null,A.chapter=t,A.progress=e,v(E.id,w.user.id,e,A.visited,{immediate:!0}),p(`#reader-finish`).hidden=!0,p(`#reader-page`).hidden=!1,H(),requestAnimationFrame(()=>B(e)))}},duration:6e3,onExpire:()=>{A.returnPoint=null}})}if(p(`#sign-out`).addEventListener(`click`,()=>g.auth.signOut()),p(`#start-reading`).addEventListener(`click`,()=>{p(`#reader-intro`).hidden=!0,p(`#reader-page`).hidden=!1,p(`#reader-open-chapters`).hidden=!1;let e=A.chapters.find(e=>e.number===A.progress?.chapter);e&&(A.chapter=e),H(),requestAnimationFrame(()=>B())}),p(`#reader-previous`).addEventListener(`click`,()=>U(A.chapter.number-1)),p(`#reader-next`).addEventListener(`click`,()=>{let e=A.chapters.find(e=>e.number===A.chapter.number+1);e?U(e.number):(p(`#reader-page`).hidden=!0,p(`#reader-finish`).hidden=!1,L(),R(),window.scrollTo({top:0,behavior:`auto`}))}),p(`#reader-finish-chapters`).addEventListener(`click`,()=>{W(),f(`reader-chapters-dialog`)}),p(`#reader-finish-notes`).addEventListener(`click`,()=>{G(),f(`reader-notes-dialog`)}),p(`#reader-manuscript`).addEventListener(`click`,Q),p(`#reader-manuscript`).addEventListener(`keydown`,e=>{e.key===`Enter`&&e.target.matches(`mark[data-note-id]`)&&Q(e)}),p(`#reader-page`).addEventListener(`click`,e=>{e.target.closest(`button, a, dialog, mark`)||!window.getSelection()?.isCollapsed||p(`.r-bar`)?.classList.remove(`is-hidden`)}),o(p(`#reader-selbar`)),p(`#reader-quick-mark`).addEventListener(`click`,async()=>{let e=A.selection;if(!e)return;let t=p(`#reader-quick-mark`);t.disabled=!0;let n=await Y({anchor:e,comment:``,editId:null});if(t.disabled=!1,n)return s(`划线失败：${n}`,`error`);A.selection=null,window.getSelection()?.removeAllRanges(),L(),await K();let r=[...A.annotations].reverse().find(t=>t.block_id===e.blockId&&t.quote===e.quote&&t.chapter_id===e.chapterId);s(`已划线`,`success`,r?{action:{label:`写想法`,run:()=>J(r)}}:{})}),p(`#reader-mark-selection`).addEventListener(`click`,()=>{A.selection&&q(A.selection,``,null)}),p(`#reader-note-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=p(`#reader-note-error`),n=p(`#reader-save-note`);if(!A.selection){t.dataset.kind=`error`,t.textContent=`选中的原文已失效，请关闭后重新选择。`;return}n.disabled=!0,n.textContent=`保存中…`,t.dataset.kind=``,t.textContent=``;let r=await Y({anchor:A.selection,comment:p(`#reader-note-text`).value.trim(),editId:A.editId});if(n.disabled=!1,n.textContent=`保存`,r){t.dataset.kind=`error`,t.textContent=`保存失败：${r}`;return}let i=!!A.editId;m(`reader-note-dialog`),A.selection=null,A.editId=null,window.getSelection()?.removeAllRanges(),await K(),s(i?`已更新`:`已保存`,`success`)}),p(`#reader-note-text`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&p(`#reader-note-form`).requestSubmit()}),p(`#reader-delete-note`).addEventListener(`click`,()=>{let e=A.annotations.find(e=>e.id===A.editId);m(`reader-note-dialog`),e&&X(e)}),p(`#reader-open-notes`).addEventListener(`click`,()=>{G(),f(`reader-notes-dialog`)}),p(`#reader-open-chapters`).addEventListener(`click`,()=>{W(),p(`.r-bar`)?.classList.remove(`is-hidden`),f(`reader-chapters-dialog`),requestAnimationFrame(()=>p(`#reader-chapter-grid [aria-current="page"]`)?.scrollIntoView({block:`nearest`}))}),p(`#reader-open-settings`).addEventListener(`click`,()=>f(`settings-dialog`)),p(`#reader-chapter-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-reader-chapter]`);if(!t)return;let n=Number(t.dataset.readerChapter);if(n===A.chapter.number&&p(`#reader-finish`).hidden){m(`reader-chapters-dialog`);return}if(n>Math.max(0,...A.visited)+1){A.pendingChapter=n;let e=A.chapters.find(e=>e.number===n),t=e?S(e).label:`第 ${n} 篇`;p(`#reader-jump-copy`).textContent=`中间还有未读章节，确定直接前往${t}？之后可随时返回当前位置。`,m(`reader-chapters-dialog`),f(`reader-jump-dialog`);return}$(n)}),p(`#reader-confirm-jump`).addEventListener(`click`,()=>{let e=A.pendingChapter;A.pendingChapter=null,m(`reader-jump-dialog`),e&&$(e)}),p(`#reader-notes-list`).addEventListener(`click`,async e=>{let t=e.target.closest(`[data-reader-note-action]`)?.dataset.readerNoteAction,n=e.target.closest(`[data-note-id]`),r=A.annotations.find(e=>e.id===n?.dataset.noteId);if(!t||!r)return;if(t===`delete`)return X(r);if(t===`edit`)return J(r);let i=A.chapters.find(e=>e.id===r.chapter_id);i&&(m(`reader-notes-dialog`),p(`#reader-intro`).hidden=!0,p(`#reader-finish`).hidden=!0,p(`#reader-page`).hidden=!1,p(`#reader-open-chapters`).hidden=!1,A.chapter=i,H(),requestAnimationFrame(()=>{(document.querySelector(`#reader-manuscript mark[data-note-id="${CSS.escape(r.id)}"]`)||document.getElementById(r.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let e=document.getElementById(r.block_id);e?.classList.add(`is-target`),setTimeout(()=>e?.classList.remove(`is-target`),1800)}))}),p(`#reader-share-notes`).addEventListener(`click`,()=>f(`reader-share-dialog`)),p(`#reader-confirm-share`).addEventListener(`click`,async()=>{if(A.notesShared||A.annotations.length===0)return;let e=p(`#reader-confirm-share`);e.disabled=!0,e.textContent=`同步中…`;let{error:t}=await g.from(`reader_note_shares`).insert({version_id:E.id,user_id:w.user.id});if(e.disabled=!1,e.textContent=`确认同步`,t){p(`#reader-share-copy`).textContent=`同步失败：${r(t)}`;return}A.notesShared=!0,m(`reader-share-dialog`),G(),s(`已同步给发起人`,`success`)}),n(),h({onBeforeChange:()=>{p(`#reader-page`)?.hidden||z()},onAfterChange:()=>{p(`#reader-page`)?.hidden||B()}}),k.on(document,`selectionchange`,()=>{clearTimeout(A.selectionTimer),A.selectionTimer=setTimeout(Z,90)}),k.on(window,`scroll`,()=>{R();let e=p(`.r-bar`);if(e&&!p(`#reader-page`)?.hidden){let t=document.scrollingElement?.scrollTop??window.scrollY;t<120||t<A.lastScrollY-4?e.classList.remove(`is-hidden`):t>A.lastScrollY+4&&t>180&&!document.querySelector(`dialog[open]`)&&e.classList.add(`is-hidden`),A.lastScrollY=t}let t=p(`#reader-selbar`);t&&!t.hidden&&requestAnimationFrame(Z),p(`#reader-page`)?.hidden||(clearTimeout(A.scrollTimer),A.scrollTimer=setTimeout(()=>z(),240))},{passive:!0}),k.on(window,`resize`,()=>{let e=p(`#reader-selbar`);e&&!e.hidden&&Z()}),k.on(window,`pagehide`,()=>z({immediate:!0})),k.on(document,`visibilitychange`,()=>{document.visibilityState===`hidden`&&z({immediate:!0})}),k.addCleanup(()=>{clearTimeout(A.scrollTimer),clearTimeout(A.selectionTimer),clearTimeout(A.selectionHideTimer)}),A.progress){let e=A.chapters.find(e=>e.number===A.progress.chapter);e&&(A.chapter=e),p(`#reader-intro`).hidden=!0,p(`#reader-page`).hidden=!1,H(),requestAnimationFrame(()=>B())}return G(),W(),{dispose:()=>k.dispose()}}export{C as mountReader};