import{A as e,C as t,D as n,E as r,M as i,N as a,P as o,S as s,T as c,_ as l,a as u,b as d,c as f,d as p,f as m,g as h,h as g,i as _,j as v,l as y,m as b,n as x,o as ee,p as S,r as te,s as ne,t as re,v as C,w,x as T,y as E}from"./index-DlZ2Z2tN.js";import{a as D,c as O,d as k,i as A,l as j,n as M,o as N,r as P,s as F,t as I,u as ie}from"./annotations-Fq8eICgB.js";function L(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function R(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function z(e){if(P(e))return`整章总评`;let t=j(e.block_id),n=e.end_block_id?j(e.end_block_id):t;return t&&n&&n!==t?`第 ${t}–${n} 段`:t?`第 ${t} 段`:e.block_id||`正文`}function ae({bookTitle:e=`未命名作品`,chapters:t=[],notes:n=[],scope:r=`chapter`,currentChapter:i=null}){if(!n.length)return``;let a=new Map(t.map(e=>[e.id,e])),o=new Map(t.map((e,t)=>[e.id,t])),s=[...n].sort((e,t)=>{let n=(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0);if(n!==0)return n;let r=+!P(e),i=+!P(t);return r===i?j(e.block_id)-j(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)):r-i}),c=[r===`chapter`&&i?`### 《${e}》${D(i)} · 修改意见（共 ${s.length} 条）`:`### 《${e}》全书修改意见（共 ${s.length} 条）`,``],l=null,u=0;for(let e of s){let t=a.get(e.chapter_id);r!==`chapter`&&e.chapter_id!==l&&(l!==null&&c.push(``),c.push(`#### ${t?D(t):`未知章节`}`),l=e.chapter_id),u+=1;let n=z(e),i=A(e)?`读者划线`:`${e.category}｜${e.severity}`,o=A(e)?`（读者仅划线，未留文字）`:e.comment.trim();if(P(e))c.push(`${u}. [${n}｜${i}] ${o}`);else{let t=String(e.quote||``).replace(/\s+/g,` `).trim();c.push(`${u}. [${n}｜${i}]`),c.push(`   > 原文：「${t}」`),c.push(`   意见：${o}`)}}return c.join(`
`)}function B({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》批注汇总`,``,`- 版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${T(i,`owner`)}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 批注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=z(e);c.push(`## ${t?D(t):`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 记录人：${T(e.author_name)}`,`- 位置：${r}`,`- 处理：${n?.disposition??`待定`}`,``,...P(e)?[]:[`> ${e.quote.replace(/\n/g,`
> `)}`,``],e.comment,n?.response?`\n作者备注：${n.response}`:``,``)}R(`${a}-批注汇总-${L()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function oe(e){R(`${e.version?.book?.title||`未命名作品`}-批注备份-${L()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var V={必须修:`must`,建议:`suggest`,疑问:`ask`},H=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],U=[`必须修`,`建议`,`疑问`];function se({bookTitle:e,version:t,member:n,members:r,chapters:i,sessionUserId:a,isEditor:o,multiEditor:s,availableBooks:c=[]}){let u=c.length>1,d=T(n.display_name,n.role),f=o?`作者`:`同看`,p=d===f?d:`${d} · ${f}`,m=u?c.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-switch-book="${v(e.slug)}" class="book-item${e.active?` is-active`:``}">
        <span class="book-item__seal" aria-hidden="true">${v(Array.from(e.title)[0]||`书`)}</span>
        <span class="book-item__info">
          <strong>《${v(e.title)}》</strong>
          <small>${e.hanCount?`${O(e.hanCount)} 字`:``}${e.label?`${e.hanCount?` · `:``}${v(e.label)}`:``}</small>
        </span>
        <span class="book-item__mark">${e.active?S(`check`):``}</span>
      </button>`).join(``):``,h=u?`
      <div class="book-switch">
        <button id="open-books" class="book-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="book-menu" title="切换作品">
          ${l(e)}
          <span class="book-trigger__text">
            <strong>《${v(e)}》</strong>
          </span>
          ${S(`chevronDown`)}
        </button>
        <div id="book-menu" class="book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="book-pop__head">全部作品 · ${c.length} 本</p>
          <div class="book-pop__list">${m}</div>
        </div>
      </div>`:`
      <div class="book-static">
        ${l(e)}
        <strong>《${v(e)}》</strong>
      </div>`;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-left">
          <button id="toggle-toc" class="tool tool--icon d-pane-btn" type="button" aria-pressed="true" title="收起或展开目录（快捷键 [）" aria-label="切换目录栏">${S(`panelLeft`)}</button>
          <div class="d-brand">${h}</div>
        </div>

        <div class="d-status">
          <div class="d-progress" title="${s?`已提交进度`:`已审阅进度`}">
            <span id="review-progress">0 / ${i.length}</span>
            <i><b id="review-progress-bar"></b></i>
          </div>
          <div class="sync-state" id="sync-state" data-status="connecting" hidden><i></i><span>连接中…</span></div>
        </div>

        <div class="d-actions">
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog" aria-label="搜索全文" title="搜索全文（Ctrl+K）">${S(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          ${o?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog" aria-label="邀请试读" title="邀请朋友试读">${S(`send`)}<span class="tool-label">邀请试读</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置" title="阅读设置">${S(`type`)}</button>
          <button id="toggle-notes" class="tool tool--icon d-pane-btn d-notes-toggle" type="button" aria-pressed="true" title="收起或展开批注栏（快捷键 ]）" aria-label="切换批注栏">${S(`panelRight`)}<b id="toggle-notes-count" hidden></b></button>
          <div class="menu">
            <button id="open-menu" class="tool tool--avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu" aria-label="账号与导出" title="账号与导出">${ee(r,a,d)}<span class="tool-label">${v(d)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" aria-label="账号与导出" hidden>
              <p class="menu-pop__head">${v(p)}</p>
              <button id="export-review" type="button" role="menuitem">${S(`download`)}<span>导出批注</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${S(`download`)}<span>导出备份</span><small>.json</small></button>
              <hr />
              <button id="sign-out" type="button" role="menuitem" class="menu-danger"><span>退出登录</span></button>
            </div>
          </div>
        </div>
        <div class="d-read-progress" aria-hidden="true"><i id="desk-read-progress"></i></div>
      </header>

      <main class="review-grid">
        <aside class="chapter-index" aria-label="目录">
          <div class="pane-head pane-head--stack">
            <div class="pane-head__row">
              <h2>目录</h2>
              <small>${i.length} 章 · ${O(t.han_count)} 字</small>
            </div>
            ${t.label?`<p class="version-caption" title="${v(t.label)}">${v(t.label)}</p>`:``}
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend">${s?`<span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span><span><i class="st" data-state="open"></i>可对照</span>`:`<span><i class="st" data-state="draft"></i>未审</span><span><i class="st" data-state="done"></i>已审</span>`}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${S(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${S(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${S(`right`)}</button>
              <button id="find-clear" class="text-button" type="button">清除</button>
            </div>
          </div>
          <div class="paper">
            <header class="paper-head">
              <p class="paper-kicker"><span id="chapter-kicker"></span><span class="kicker-dot" aria-hidden="true">·</span><span id="chapter-meta"></span></p>
              <h1 id="chapter-title"></h1>
            </header>
            <article id="manuscript" class="manuscript"></article>
            <nav class="chapter-turn" aria-label="章节翻页">
              <button id="previous-chapter" class="turn-card turn-card--prev" type="button">
                ${S(`left`)}
                <span class="turn-card__body"><small>上一章</small><strong id="previous-chapter-name"></strong></span>
              </button>
              <span id="chapter-position" class="turn-pos"></span>
              <button id="next-chapter" class="turn-card turn-card--next" type="button">
                <span class="turn-card__body"><small>下一章</small><strong id="next-chapter-name"></strong></span>
                ${S(`right`)}
              </button>
            </nav>
          </div>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head pane-head--ledger">
            <h2>批注 <small id="note-count">0</small></h2>
            <div class="ledger-head-actions">
              <button id="add-chapter-note" class="ledger-tool" type="button" title="记录本章整体意见（无需划词）">${S(`plus`)}<span>整章总评</span></button>
              <button id="copy-notes-ai" class="ledger-tool ledger-tool--accent" type="button" title="一键复制当前视图批注，直接粘贴发给 AI 定点修改">${S(`copy`)}<span>复制给AI</span></button>
              <span id="blind-badge" class="blind-badge" hidden>${S(`lock`)}<span>各自批注</span></span>
            </div>
          </div>
          <div id="submission-state" class="submission-state" hidden></div>
          <div class="ledger-tabs" role="tablist" aria-label="批注范围">
            <button type="button" role="tab" data-scope="chapter" aria-selected="true">本章</button>
            <button type="button" role="tab" data-scope="all" aria-selected="false">全书</button>
          </div>
          <div id="note-filters" class="ledger-filters" role="group" aria-label="筛选批注">
            <button type="button" data-filter="all" aria-pressed="true">全部</button>
            <button type="button" data-filter="open" aria-pressed="false">待处理</button>
            <button type="button" data-filter="must" aria-pressed="false">必须修</button>
            <button type="button" data-filter="reader" aria-pressed="false" hidden>读者</button>
          </div>

          <section id="note-composer" class="note-composer" aria-labelledby="note-composer-title" hidden>
            <form id="note-form" class="note-composer__form">
              <header class="note-composer__head">
                <h3 id="note-composer-title">添加批注</h3>
                <button id="close-composer" type="button" class="icon-button" aria-label="关闭批注输入">${S(`close`)}</button>
              </header>
              <blockquote id="selected-quote" class="quote"></blockquote>
              <fieldset class="field field--compact">
                <legend>类型</legend>
                <div class="chips">${H.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
              </fieldset>
              <fieldset class="field field--compact">
                <legend>级别</legend>
                <div class="seg seg--radio">${U.map(e=>`<label data-severity="${V[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
              </fieldset>
              <label class="field field--compact">
                <span>意见</span>
                <textarea id="note-comment" rows="3" required placeholder="写下修改建议或疑问…"></textarea>
              </label>
              <p id="note-error" class="form-message" role="alert"></p>
              <div class="note-composer__actions">
                <span class="hint"><kbd>Ctrl</kbd>+<kbd>↵</kbd> 保存</span>
                <span class="spacer"></span>
                <button id="cancel-note" class="button button--sm" type="button">取消</button>
                <button class="button button--accent button--sm" type="submit">保存</button>
              </div>
            </form>
          </section>

          <div id="notes-list" class="notes-list"></div>
          <div class="ledger-submit">
            <button id="submit-chapter" class="button button--ink button--block" type="button">${s?`提交本章`:`标为已审`}</button>
            <p id="submit-help"></p>
          </div>
        </aside>
      </main>

      <button id="desk-back-top" class="back-top" type="button" aria-label="回到顶部" title="回到顶部" hidden>${S(`up`)}</button>

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${S(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${S(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${S(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${S(`note`)}<span>添加批注</span><kbd>N</kbd></button>
        <span class="selbar-hint" data-for="locked">本章已锁定</span>
      </div>
    </div>

    ${o?`
    <dialog id="invite-reader-dialog" class="sheet sheet--invite" aria-labelledby="invite-title">
      <section class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请朋友试读</h2><button type="button" class="icon-button" data-close aria-label="关闭">${S(`close`)}</button></header>
        <form id="create-link-form" class="invite-quick">
          <label class="field field--compact">
            <span>微信直达试读链接（免填邮箱，点开即读）</span>
            <div class="invite-quick__row">
              <input id="invite-link-name" name="display_name" type="text" maxlength="40" autocomplete="off" required placeholder="填朋友称呼，如：阿泽" />
              <button class="button button--accent" type="submit">生成链接</button>
            </div>
          </label>
          <p class="field-help invite-quick__help">首次打开自动绑定对方微信，转发给别人无效，也看不到你的批注。</p>
        </form>
        <div id="invite-link-result" class="invite-result" hidden>
          <div class="invite-result__head">
            <strong id="invite-link-who"></strong>
            <span id="invite-link-badge" class="invite-result__tip">已生成专属链接</span>
          </div>
          <div class="invite-result__row">
            <input id="invite-link-url" type="text" readonly aria-label="专属试读链接" />
            <button id="copy-invite-link" class="button button--ink" type="button">复制链接</button>
          </div>
        </div>
        <p id="invite-reader-message" class="form-message" role="status"></p>

        <section class="reader-board" aria-label="试读进度">
          <header class="reader-board__head">
            <h3>试读进度 <small id="reader-board-count"></small></h3>
            <button id="refresh-reader-board" class="text-button reader-board__refresh" type="button">刷新</button>
          </header>
          <div id="reader-board-list" class="reader-board__list"></div>
        </section>

        <details class="invite-alt">
          <summary>或按邮箱发送邀请</summary>
          <form id="invite-reader-form" class="invite-alt__form">
            <div class="invite-alt__grid">
              <label class="field field--compact">
                <span>称呼（选填）</span>
                <input id="invite-reader-alias" name="display_name" type="text" maxlength="40" autocomplete="off" placeholder="如：阿泽" />
              </label>
              <label class="field field--compact">
                <span>对方邮箱</span>
                <input id="invite-reader-email" name="email" type="email" autocomplete="off" required placeholder="name@example.com" />
              </label>
            </div>
            <div class="sheet-actions"><span class="spacer"></span><button class="button" type="submit">发送邮件邀请</button></div>
          </form>
        </details>
      </section>
    </dialog>`:``}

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
          <label class="find find--big">${S(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p></div>
      </section>
    </dialog>

    ${x()}
    ${E}`}function ce({state:e,onCloseMenu:t,onNavigateChapter:n,onPatchHighlights:r}){function i(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=f(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=u(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function o(t){e.findQuery=t,e.findIndex=0,r(t,{force:!0}),t&&requestAnimationFrame(()=>i(0))}function s(){e.findQuery=``,e.findIndex=0,r(``,{force:!0})}function c(t){let n=u(`#search-results`);if(!t){n.innerHTML=`<p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p>`;return}let r=t.toLocaleLowerCase(`zh-CN`),i=0,o=e.chapters.flatMap(n=>{let a=n.content.toLocaleLowerCase(`zh-CN`),o=a.indexOf(r),s=n.title.toLocaleLowerCase(`zh-CN`).includes(r);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=a.indexOf(r,e+r.length))c+=1;return i+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});o.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),n.innerHTML=o.length?`<p class="search-summary">找到 ${i} 处（共 ${o.length} 章）</p>`+o.map(({chapter:e,isCurrent:n,count:r,snippet:i})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${v(D(e))}${n?`<em class="search-tag">本章</em>`:``}</strong><small>${r} 处</small></span><span class="search-snippet">${a(i,t)}</span></button>`).join(``):`<p class="search-empty">没找到“${v(t)}”，换个词试试。</p>`}function l(n=``){t(),g(`search-dialog`),requestAnimationFrame(()=>{let t=u(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,c(r)),t.focus(),t.select()})}return u(`#open-search`).addEventListener(`click`,l),u(`#dialog-search`).addEventListener(`input`,e=>c(e.target.value.trim())),u(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex-1+t.length)%t.length)}),u(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex+1)%t.length)}),u(`#find-clear`).addEventListener(`click`,s),u(`#search-results`).addEventListener(`click`,t=>{let r=t.target.closest(`[data-result]`);if(!r)return;let i=u(`#dialog-search`).value.trim(),a=Number(r.dataset.result);y(`search-dialog`),a!==e.chapter.number&&n(a),o(i)}),{open:l,clear:s}}function W(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function G(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function K(e){let t=u(`#note-error`);t&&(t.textContent=e,t.dataset.kind=e?`error`:``)}function le(e){try{let t=JSON.parse(localStorage.getItem(e)||`[]`);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function q(e,t){try{localStorage.setItem(e,JSON.stringify([...t]))}catch{}}function ue({state:n,session:r,member:i,version:a,bookTitle:c,isChapterSubmitted:l,canCompareChapter:f,onHideSelbar:p,onDataChanged:m,onLocateNote:h,onSetMobilePane:_,onEnsureNotesVisible:b,onHoverNote:x,onCopyText:te,onReviewStatusChanged:ne}){let re=`zensia-solo-reviewed-v1:${a.id}:${r.user.id}`,w=`zensia-solo-resolved-v1:${a.id}:${r.user.id}`,E=le(re),D=le(w);function O(){return d(n.members).length<=1}function k(e){return l(e)?!0:O()&&E.has(e)}function F(e,t){return t&&(t.disposition===`采纳`||t.disposition===`不采纳`||t.disposition===`已解决`)?!0:O()&&D.has(e.id)}function ie(e){return s(i.role)?!t(n.members,e.author_id)||f(e.chapter_id):!1}function L(){let e=new Map(n.decisions.map(e=>[e.annotation_id,e]));return n.annotations.filter(e=>n.noteScope===`all`||e.chapter_id===n.chapter.id).filter(r=>n.noteFilter===`must`?r.severity===`必须修`&&t(n.members,r.author_id):n.noteFilter===`reader`?!t(n.members,r.author_id):n.noteFilter!==`open`||!F(r,e.get(r.id)))}function R(e){let t=new Map(n.chapters.map((e,t)=>[e.id,t]));return[...e].sort((e,r)=>{if(n.noteScope===`all`){let n=(t.get(e.chapter_id)??0)-(t.get(r.chapter_id)??0);if(n!==0)return n}let i=+!P(e),a=+!P(r);return i===a?j(e.block_id)-j(r.block_id)||(e.start_offset??0)-(r.start_offset??0)||String(e.created_at).localeCompare(String(r.created_at)):i-a})}function z({title:e,selection:t,editId:r=null,category:i=null,severity:a=`建议`,comment:o=``}){n.editId=r,n.selection=t,p(),b?.();let s=u(`#note-composer`);if(!s)return;let c=t?.blockId===M;u(`#note-composer-title`).textContent=e;let l=u(`#selected-quote`);l&&(l.hidden=c,l.textContent=c?``:t?.quote||``),W(`category`,i||(c?`节奏`:n.lastCategory||`文笔`)),W(`severity`,a||`建议`);let d=u(`#note-comment`);d&&(d.placeholder=c?`写下对本章节奏、结构或整体感觉的意见…`:`写下修改建议或疑问…`,d.value=o||``),K(``),s.hidden=!1,window.matchMedia(`(max-width: 63.99rem)`).matches&&_(`notes`),requestAnimationFrame(()=>{d&&(d.focus(),d.setSelectionRange(d.value.length,d.value.length))})}function B(){let e=u(`#note-composer`);e&&(e.hidden=!0),n.editId=null,n.selection=null,K(``)}function oe(){n.selection&&z({title:`添加批注`,selection:n.selection,category:n.lastCategory||`文笔`,severity:`建议`,comment:``})}function H(){if(l(n.chapter.id)){C(`本章已锁定，无法再添批注`);return}z({title:`整章总评 · ${N(n.chapter)}`,selection:{chapterId:n.chapter.id,blockId:M,endBlockId:M,startOffset:null,endOffset:null,prefix:null,suffix:null,quote:`整章总评`},category:`节奏`,severity:`建议`,comment:``})}function U(){let e=u(`#notes-list`);if(!e)return;let i=new Map(n.decisions.map(e=>[e.annotation_id,e])),a=n.annotations.filter(e=>e.chapter_id===n.chapter.id).length,o=n.annotations.some(e=>!t(n.members,e.author_id)),s=document.querySelector(`#note-filters [data-filter="reader"]`);s&&(s.hidden=!o,!o&&n.noteFilter===`reader`&&(n.noteFilter=`all`,document.querySelectorAll(`#note-filters [data-filter]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.filter===`all`))}))),u(`#note-count`).textContent=String(a);let c=u(`#mobile-note-count`);c&&(c.hidden=a===0,c.textContent=String(a));let d=u(`#toggle-notes-count`);d&&(d.hidden=a===0,d.textContent=String(a));let f=L(),p=u(`#copy-notes-ai`);p&&(p.disabled=f.length===0);let m=R(f),h=O();e.innerHTML=m.map(e=>{let a=n.chapters.find(t=>t.id===e.chapter_id),o=e.author_id===r.user.id,s=i.get(e.id),c=ie(e),u=!t(n.members,e.author_id),d=P(e),f=F(e,s),p=u?`reader`:V[e.severity]||`ask`,m=u&&A(e),g=m?`仅划线`:e.comment,_=T(e.author_name,u?`reviewer`:`owner`),y=!!(s&&(!c||s.response)),b=d?0:j(e.block_id);return`<article class="note-card" data-note-id="${v(e.id)}" data-own="${o}" data-severity="${p}" data-chapter-note="${d}" data-resolved="${f}" ${e.id===n.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${d?`<span class="sev sev--chapter">整章总评</span>`:``}
          ${u?`<span class="sev sev--reader">读者笔记</span>`:`<span class="sev sev--${p}">${v(e.severity)}</span><span class="note-cat">${v(e.category)}</span>`}
          ${b?`<span class="note-para">P${b}</span>`:``}
          ${n.noteScope===`all`&&a?`<span class="note-where">${v(N(a))}</span>`:``}
          <span class="note-who">${ee(n.members,e.author_id,_)}${o?`我`:v(_)}</span>
        </header>
        ${d?``:`<blockquote class="quote quote--${o?`own`:`peer`}">${v(e.quote)}</blockquote>`}
        <p class="note-body${m?` note-body--quiet`:``}">${v(g)}</p>
        ${y?`<p class="decision-line" data-disposition="${s.disposition===`采纳`?`accept`:`reject`}">${S(s.disposition===`采纳`?`check`:`close`)}<span>${v(s.disposition)}${s.response?` · ${v(s.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          ${d?``:`<button type="button" data-action="locate">看原文</button>`}
          ${o&&!l(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${h&&o?`<span class="spacer"></span><button type="button" class="resolve-btn" data-action="toggle-resolve" aria-pressed="${f}">${S(`check`)}<span>${f?`已处理`:`标已处理`}</span></button>`:``}
          ${c?`<span class="spacer"></span><span class="decide" role="group" aria-label="处理意见"><button type="button" data-action="accept" aria-pressed="${s?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${s?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${S(`note`)}<p>${n.noteFilter===`all`?n.noteScope===`chapter`?`这一章还没有批注`:`全书还没有批注`:`当前筛选下没有批注`}</p><p class="empty__sub">${n.noteFilter===`all`?n.noteScope===`chapter`&&!l(n.chapter.id)?`选中正文就能记一笔，或点右上「整章总评」。`:``:`切回「全部」可查看其他条目。`}</p></div>`}function se(){let e=u(`#submission-state`);if(!e)return;let i=n.submissions.filter(e=>e.chapter_id===n.chapter.id),a=i.some(e=>e.user_id===r.user.id),o=d(n.members),s=o.length<=1,c=f(n.chapter.id),l=k(n.chapter.id),p=u(`#submit-chapter`),m=u(`#submit-help`);if(s)a?(p.disabled=!0,p.dataset.reviewed=`true`,p.innerHTML=`${S(`check`)}<span>本章已锁定</span>`,m.textContent=`该章曾以旧模式提交锁定。`,m.hidden=!1):(p.disabled=!1,p.dataset.reviewed=String(l),p.innerHTML=l?`${S(`check`)}<span>已审阅（点击取消）</span>`:`标为已审`,m.textContent=l?`可随时继续添改批注，不影响修改。`:`仅标记审阅进度，不锁定本章批注。`,m.hidden=!1);else{p.disabled=a,p.dataset.reviewed=String(a),p.innerHTML=a?`${S(`check`)}<span>本章已提交</span>`:`提交本章`;let e=a?c?``:`等其他人也提交后就能对照批注。`:`提交后不再改动，大家都提交后开放对照。`;m.textContent=e,m.hidden=!e}let h=u(`#add-chapter-note`);h&&(h.disabled=a);let g=u(`#blind-badge`);g&&(g.hidden=s,g.innerHTML=c?`${S(`eye`)}<span>可对照</span>`:`${S(`lock`)}<span>各自批注</span>`,g.dataset.open=String(c));let _=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&!t(n.members,e.author_id)).length,y=!s;if(e.hidden=!y&&_===0,e.hidden)e.innerHTML=``;else{let t=o.some(e=>e.user_id===r.user.id)?o:[...o,...n.members.filter(e=>e.user_id===r.user.id)];e.innerHTML=`${y?`<ul class="people">${t.map(e=>{let t=e.user_id===r.user.id,o=i.some(t=>t.user_id===e.user_id),s=o?`已提交`:t?`在看`:a?`还没交`:`未公开`,c=o?`done`:t?`draft`:a?`waiting`:`sealed`,l=T(e.display_name,e.role);return`<li data-state="${c}">${ee(n.members,e.user_id,l)}<span class="people__name">${t?`我`:v(l)}</span><span class="people__state">${s}</span></li>`}).join(``)}</ul>`:``}${_?`<p class="reader-note-line">${S(`mark`)}<span>试读笔记 ${_} 条</span></p>`:``}`}let b=s?n.chapters.filter(e=>k(e.id)).length:new Set(n.submissions.filter(e=>e.user_id===r.user.id).map(e=>e.chapter_id)).size;u(`#review-progress`).textContent=`${s?`已审`:`已提交`} ${b}/${n.chapters.length}`;let x=u(`#review-progress-bar`);x&&(x.style.transform=`scaleX(${n.chapters.length?b/n.chapters.length:0})`)}return u(`#selbar-annotate`)?.addEventListener(`click`,oe),u(`#add-chapter-note`)?.addEventListener(`click`,H),u(`#close-composer`)?.addEventListener(`click`,B),u(`#cancel-note`)?.addEventListener(`click`,B),u(`#copy-notes-ai`)?.addEventListener(`click`,async()=>{let e=L();if(!e.length)return C(`当前没有可复制的批注`);let t=ae({bookTitle:c,chapters:n.chapters,notes:e,scope:n.noteScope,currentChapter:n.chapter}),r=await te?.(t);C(r?`已复制 ${e.length} 条批注，直接粘贴发给 AI 即可`:`剪贴板受限，请改用右上角菜单导出 .md`,r?`success`:`error`)}),u(`#notes-list`).addEventListener(`mouseover`,e=>{let t=e.target.closest(`[data-note-id]`);x?.(t?t.dataset.noteId:null)}),u(`#notes-list`).addEventListener(`mouseleave`,()=>x?.(null)),u(`#notes-list`).addEventListener(`click`,async t=>{let i=t.target.closest(`[data-note-id]`);if(!i)return;let s=n.annotations.find(e=>e.id===i.dataset.noteId);if(!s)return;let c=t.target.closest(`[data-action]`);if(!c){!t.target.closest(`button, a`)&&!P(s)&&h(s);return}let l=c.dataset.action;if(l===`locate`)h(s);else if(l===`toggle-resolve`)D.has(s.id)?D.delete(s.id):D.add(s.id),q(w,D),U();else if(l===`edit`)z({title:P(s)?`编辑整章总评`:`编辑批注`,editId:s.id,selection:{quote:s.quote,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,chapterId:s.chapter_id},category:s.category,severity:s.severity,comment:s.comment});else if(l===`delete`){let{error:t}=await o.from(`annotations`).delete().eq(`id`,s.id);if(t)return C(`删除失败：${e(t)}`,`error`);D.delete(s.id),q(w,D),n.editId===s.id&&B(),await m(),C(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await I({base:{versionId:s.version_id,authorId:s.author_id,authorName:s.author_name,category:s.category,severity:s.severity,comment:s.comment},anchor:{chapterId:s.chapter_id,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,quote:s.quote},kind:s.kind||`review`});if(t.error)return C(`恢复失败：${e(t.error)}`,`error`);await m(),C(`已恢复`,`success`)}}})}else if(l===`accept`||l===`reject`){let t=l===`accept`?`采纳`:`不采纳`,{error:n}=await o.from(`annotation_decisions`).upsert({annotation_id:s.id,version_id:a.id,decided_by:r.user.id,disposition:t},{onConflict:`annotation_id`});if(n)return C(`没能保存：${e(n)}`,`error`);await m()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{n.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),U()})),document.querySelectorAll(`#note-filters [data-filter]`).forEach(e=>e.addEventListener(`click`,()=>{n.noteFilter=e.dataset.filter,document.querySelectorAll(`#note-filters [data-filter]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),U()})),u(`#note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let o=t.currentTarget.querySelector(`[type='submit']`),s=u(`#note-comment`).value.trim();if(!s)return K(`请填写修改建议或疑问。`);if(!n.selection)return K(`刚才选中的文字位置变了，关掉重选一下就好。`);let c=G(`category`)||`其他`;n.selection.blockId!==`chapter`&&(n.lastCategory=c),o.disabled=!0,o.textContent=`保存中…`;let l=!!n.editId,d=await I({base:{versionId:a.id,authorId:r.user.id,authorName:T(i.display_name,i.role),category:c,severity:G(`severity`)||`建议`,comment:s},anchor:n.selection,kind:`review`,editId:n.editId});if(o.disabled=!1,o.textContent=`保存`,d.error)return K(`保存失败：${e(d.error)}`);B(),window.getSelection()?.removeAllRanges(),await m(),C(l?`已更新`:`已保存`,`success`)}),u(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)?(e.preventDefault(),u(`#note-form`).requestSubmit()):e.key===`Escape`&&(e.preventDefault(),B())}),u(`#submit-chapter`).addEventListener(`click`,()=>{if(O()){if(l(n.chapter.id))return;E.has(n.chapter.id)?(E.delete(n.chapter.id),C(`已取消本章已审标记`)):(E.add(n.chapter.id),C(`已标记本章已审`,`success`)),q(re,E),se(),ne?.();return}let e=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&e.author_id===r.user.id).length;u(`#submit-copy`).textContent=`你在${N(n.chapter)}留了 ${e} 条批注。提交后就不能再改了，等大家都提交后一起对照。`,g(`submit-dialog`)}),u(`#confirm-submit`).addEventListener(`click`,async t=>{t.preventDefault();let i=u(`#confirm-submit`);i.disabled=!0;let{error:s}=await o.from(`chapter_submissions`).insert({version_id:a.id,chapter_id:n.chapter.id,user_id:r.user.id});if(i.disabled=!1,y(`submit-dialog`),s)return C(`提交失败：${e(s)}`,`error`);await m(),C(`本章已提交`,`success`)}),{renderNotes:U,renderSubmissionState:se,openSelectionComposer:oe,openChapterNoteComposer:H,closeComposer:B,isChapterReviewed:k}}async function de({app:t,session:l,member:x,version:S,chapters:E,members:D,availableBooks:A=[],initialChapterNumber:j}){let M=p(),P=S.book?.title||`未命名作品`,I=s(x.role),L={chapters:E,chapter:E.find(e=>e.number===j)||E[0],blocks:[],members:D,annotations:[],submissions:[],decisions:[],readerLinks:[],readerProgress:[],readerShares:[],selection:null,editId:null,noteScope:`chapter`,noteFilter:`all`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function R(e){return L.submissions.some(t=>t.chapter_id===e&&t.user_id===l.user.id)}function z(e){let t=d(L.members),n=L.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function ae(e){return d(L.members).length>1&&z(e)?`open`:Q?.isChapterReviewed(e)?`done`:`draft`}let V=`zensia-desk-layout-v1`,H=(()=>{try{let e=JSON.parse(localStorage.getItem(V)||`{}`);return{tocOpen:e.tocOpen!==!1,notesOpen:e.notesOpen!==!1}}catch{return{tocOpen:!0,notesOpen:!0}}})(),U=()=>{document.body.dataset.tocOpen=String(H.tocOpen),document.body.dataset.notesOpen=String(H.notesOpen),u(`#toggle-toc`)?.setAttribute(`aria-pressed`,String(H.tocOpen)),u(`#toggle-notes`)?.setAttribute(`aria-pressed`,String(H.notesOpen));try{localStorage.setItem(V,JSON.stringify(H))}catch{}};document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=L.mobilePane,t.innerHTML=se({bookTitle:P,version:S,member:x,members:D,chapters:E,sessionUserId:l.user.id,isEditor:I,multiEditor:d(D).length>1,availableBooks:A}),U();function W(){let e=u(`#desk-menu`);e&&!e.hidden&&(e.hidden=!0,u(`#open-menu`)?.setAttribute(`aria-expanded`,`false`));let t=u(`#book-menu`);t&&!t.hidden&&(t.hidden=!0,u(`#open-books`)?.setAttribute(`aria-expanded`,`false`))}function G(){let e=u(`#desk-read-progress`),t=u(`#desk-back-top`),n=document.scrollingElement?.scrollTop??window.scrollY;if(t&&(t.hidden=n<480),!e)return;let r=u(`#manuscript`);if(!r)return;let i=r.offsetTop-window.innerHeight*.25,a=Math.max(1,r.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${f((n-i)/a,0,1).toFixed(4)})`}function K(){clearTimeout(L.selectionHideTimer);let e=u(`#desk-selbar`);e&&(e.hidden=!0)}function le(){clearTimeout(L.selectionHideTimer),L.selectionHideTimer=setTimeout(()=>{let e=u(`#desk-selbar`);e&&(e.hidden=!0),L.selection=null,L.pendingHighlightPatch&&(L.pendingHighlightPatch=!1,Y(L.findQuery))},220)}function q(e){L.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function de(e){let t=e.author_id===l.user.id,n=L.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===L.focusNoteId?`is-focus`:``].join(` `)}function J(){let e=u(`#chapter-list`);if(!e)return;let t=new Map;for(let e of L.annotations.filter(e=>e.author_id===l.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n=d(L.members).length>1?{draft:`未提交`,done:`已提交`,open:`可对照`}:{draft:`未审`,done:`已审`,open:`可对照`};e.innerHTML=L.chapters.map(e=>{let r=F(e),i=ae(e.id),a=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===L.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?v(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${v(r.name||r.label)}</strong><small>${O(e.han_count)} 字${a?` · ${a} 注`:``}</small></span>
          <i class="st" data-state="${i}" title="${n[i]}" aria-label="${n[i]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function Y(e=``,{force:t=!1}={}){let n=u(`#manuscript`);if(!n)return;if(!t&&m(n)){L.pendingHighlightPatch=!0;return}L.pendingHighlightPatch=!1;let r=L.annotations.filter(e=>e.chapter_id===L.chapter.id),i=0;for(let t of L.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let o,s=!1;if(e)o=a(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),i+=(o.match(/class="find-hit"/g)||[]).length;else{let e=k(t,r,de);o=e.html,s=e.matchedCount>0}n.innerHTML!==o&&(n.innerHTML=o),n.dataset.noted=String(s)}let o=u(`#find-bar`);o&&(o.hidden=!e,e&&(u(`#find-bar-text`).textContent=`“${e}”`,u(`#find-count`).textContent=i?`${Math.min(L.findIndex+1,i)}/${i}`:`本章无匹配`,u(`#find-prev`).disabled=i<=1,u(`#find-next`).disabled=i<=1))}function fe(){let e=u(`#manuscript`);if(!e)return;L.blocks=i(L.chapter.content);let t=0;e.innerHTML=L.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;e.type===`paragraph`&&(t+=1);let r=e.type===`paragraph`?` data-block-num="P${t}"`:``;return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"${r}></${n}>`}).join(``),Y(L.findQuery,{force:!0})}function pe(){let e=F(L.chapter),t=Math.max(1,Math.round((L.chapter.han_count||0)/520));u(`#chapter-kicker`).textContent=e.label,u(`#chapter-title`).textContent=e.name||e.label,u(`#chapter-meta`).textContent=`${O(L.chapter.han_count)} 字 · 约 ${t} 分钟`;let n=L.chapters.findIndex(e=>e.id===L.chapter.id),r=L.chapters[n-1],i=L.chapters[n+1];u(`#chapter-position`).textContent=`${n+1} / ${L.chapters.length}`,u(`#previous-chapter`).disabled=!r,u(`#next-chapter`).disabled=!i,u(`#previous-chapter-name`).textContent=r?F(r).name||F(r).label:`已是第一章`,u(`#next-chapter-name`).textContent=i?F(i).name||F(i).label:`已是最后一章`,document.title=`${N(L.chapter)} · 《${P}》`,Q.closeComposer(),fe(),Q.renderNotes(),Q.renderSubmissionState(),requestAnimationFrame(G)}function X(e){let t=L.chapters.find(t=>t.number===e);t&&(L.chapter=t,L.findQuery=``,L.findIndex=0,r(S.id,l.user.id,t.number),history.replaceState(null,``,c(window.location.href,{bookSlug:S.book?.slug,chapterNumber:t.number})),J(),pe(),K(),window.scrollTo({top:0,behavior:`auto`}),u(`.paper-column`)?.scrollTo?.({top:0}),q(`text`))}async function me(){let[t,n,r]=await Promise.all([o.from(`annotations`).select(`*`).eq(`version_id`,S.id).order(`created_at`),o.from(`chapter_submissions`).select(`*`).eq(`version_id`,S.id),o.from(`annotation_decisions`).select(`*`).eq(`version_id`,S.id)]);if(t.error)return C(`同步失败：${e(t.error)}`,`error`);L.annotations=t.data||[],L.submissions=n.data||[],L.decisions=r.data||[],J(),Y(L.findQuery),Q.renderNotes(),Q.renderSubmissionState(),I&&u(`#invite-reader-dialog`)?.open&&ge()}async function he(e,t=null){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{if(t)return t.focus(),t.select(),document.execCommand(`copy`)}catch{}return!1}function ge(){let e=u(`#reader-board-list`);if(!e)return;let t=_({links:L.readerLinks,members:L.members,progressRows:L.readerProgress,shares:L.readerShares,annotations:L.annotations,totalChapters:L.chapters.length}),n=t.filter(e=>!e.revoked).length,r=u(`#reader-board-count`);if(r&&(r.textContent=n?`${n} 人`:``),!t.length){e.innerHTML=`<p class="reader-board__empty">发出第一条试读链接后，这里会实时显示每位朋友读到了第几章。</p>`;return}e.innerHTML=t.map(e=>{let t=e.claimed&&!e.revoked&&e.overallPercent>0,n=e.shared?`<button type="button" class="reader-board__notes" data-view-reader-notes="${v(e.userId||``)}">${e.sharedNoteCount?`已发来 ${e.sharedNoteCount} 条笔记`:`已开放笔记`}</button>`:``,r=e.linkId?`<div class="reader-board__actions">
            <button type="button" data-rotate-link="${v(e.linkId)}" title="朋友换了手机或清过缓存时，换一条新链接并保留原有进度">${e.revoked?`重新启用`:`换新链接`}</button>
            ${e.revoked?``:`<button type="button" class="danger" data-revoke-link="${v(e.linkId)}">停用</button>`}
          </div>`:``;return`
        <article class="reader-row" data-state="${e.stateKey}">
          <div class="reader-row__top">
            <span class="reader-row__who">${ee(L.members,e.userId||e.linkId||e.name,e.name)}<strong>${v(e.name)}</strong></span>
            ${e.lastActiveLabel?`<small class="reader-row__time">${v(e.lastActiveLabel)}</small>`:``}
          </div>
          <div class="reader-row__meta">
            <span class="reader-row__status">${v(e.statusLabel)}</span>
            ${n}
          </div>
          ${t?`<i class="reader-row__bar" aria-hidden="true"><b style="width:${e.overallPercent}%"></b></i>`:``}
          ${r}
        </article>`}).join(``)}async function Z(){if(!I)return;let[e,t,n,r]=await Promise.all([o.from(`review_reader_links`).select(`id, display_name, user_id, claimed_at, last_opened_at, revoked_at, created_at`).eq(`version_id`,S.id).order(`created_at`,{ascending:!1}),o.from(`review_members`).select(`user_id, display_name, role`).eq(`version_id`,S.id).order(`created_at`),o.from(`reader_progress`).select(`user_id, chapter_number, ratio, visited_chapters, updated_at`).eq(`version_id`,S.id),o.from(`reader_note_shares`).select(`user_id, shared_at`).eq(`version_id`,S.id)]);e.error||(L.readerLinks=e.data||[]),!t.error&&t.data&&(L.members=t.data),n.error||(L.readerProgress=n.data||[]),r.error||(L.readerShares=r.data||[]),ge()}let _e=ce({state:L,onCloseMenu:W,onNavigateChapter:X,onPatchHighlights:Y}),Q=ue({state:L,session:l,member:x,version:S,bookTitle:P,isChapterSubmitted:R,canCompareChapter:z,onHideSelbar:K,onDataChanged:me,onSetMobilePane:q,onEnsureNotesVisible:()=>{H.notesOpen||(H.notesOpen=!0,U())},onHoverNote:e=>{document.querySelectorAll(`#manuscript mark.is-hover`).forEach(e=>e.classList.remove(`is-hover`)),e&&document.querySelectorAll(`#manuscript mark[data-note-id="${CSS.escape(e)}"], #manuscript mark[data-note-ids*="${CSS.escape(e)}"]`).forEach(e=>e.classList.add(`is-hover`))},onCopyText:e=>he(e),onReviewStatusChanged:J,onLocateNote:e=>{let t=L.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==L.chapter.id&&X(t.number),_e.clear(),q(`text`),L.focusNoteId=e.id,Y(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(L.focusTimer),L.focusTimer=setTimeout(()=>{L.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}});function ve(e){L.focusNoteId=e;let t=L.annotations.find(t=>t.id===e);t&&t.chapter_id!==L.chapter.id&&(L.noteScope=`all`),H.notesOpen||(H.notesOpen=!0,U()),window.matchMedia(`(max-width: 63.99rem)`).matches&&q(`notes`),Q.renderNotes(),Y(L.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(L.focusTimer),L.focusTimer=setTimeout(()=>{L.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function ye(){if(document.querySelector(`dialog[open]`))return;let e=u(`#desk-selbar`);if(!e)return;let t=ie(u(`#manuscript`));if(t.state!==`ok`)return le();if(clearTimeout(L.selectionHideTimer),R(L.chapter.id)){e.dataset.state=`locked`,L.selection=null,h(e,t.rect);return}e.dataset.state=`ok`,L.selection={...t,chapterId:L.chapter.id},h(e,t.rect)}function be(){return{version:S,chapters:L.chapters.map(({content:e,...t})=>t),annotations:L.annotations,submissions:L.submissions,decisions:L.decisions}}u(`#sign-out`).addEventListener(`click`,()=>o.auth.signOut());function xe({name:e,token:t,tip:n=`已生成专属链接`}){let r=u(`#invite-link-result`),i=u(`#invite-link-url`),a=u(`#invite-link-who`),o=u(`#invite-link-badge`);if(!r||!i)return``;let s=te(window.location.href,{bookSlug:S.book?.slug||``,token:t});return a&&(a.textContent=`${e} 的试读链接`),o&&(o.textContent=n),i.value=s,r.hidden=!1,s}u(`#invite-reader`)?.addEventListener(`click`,()=>{let e=u(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),ge(),g(`invite-reader-dialog`),Z(),requestAnimationFrame(()=>u(`#invite-link-name`)?.focus())}),u(`#refresh-reader-board`)?.addEventListener(`click`,()=>Z()),u(`#copy-invite-link`)?.addEventListener(`click`,async()=>{let e=u(`#invite-link-url`);if(!e?.value)return;let t=await he(e.value,e);C(t?`试读链接已复制，直接发微信即可`:`请长按或按 Ctrl+C 复制链接`,t?`success`:``)}),u(`#create-link-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.currentTarget,r=n.querySelector(`button[type="submit"]`),i=u(`#invite-reader-message`),a=new FormData(n).get(`display_name`)?.toString().trim()||`试读朋友`;r.disabled=!0,r.textContent=`生成中…`,i&&(i.textContent=``,i.dataset.kind=``);let{data:s,error:c}=await o.rpc(`owner_create_reader_link`,{p_version_id:S.id,p_display_name:a});if(r.disabled=!1,r.textContent=`生成链接`,c||!s?.token){i&&(i.textContent=`没能生成链接：${e(c)}`,i.dataset.kind=`error`);return}n.reset(),await he(xe({name:s.display_name||a,token:s.token}),u(`#invite-link-url`))&&C(`已复制 ${s.display_name||a} 的试读链接`,`success`),await Z()}),u(`#reader-board-list`)?.addEventListener(`click`,async t=>{let n=t.target.closest(`[data-rotate-link]`);if(n){let t=n.dataset.rotateLink;n.disabled=!0;let{data:r,error:i}=await o.rpc(`owner_rotate_reader_link`,{p_link_id:t});if(n.disabled=!1,i||!r?.token){C(`换新链接失败：${e(i)}`,`error`);return}let a=await he(xe({name:r.display_name,token:r.token,tip:`已换新链接（原进度保留）`}),u(`#invite-link-url`));C(a?`新链接已复制，发给对方即可接着读`:`已生成新链接，请点击复制`,`success`),await Z();return}let r=t.target.closest(`[data-revoke-link]`);if(r){let t=r.dataset.revokeLink;r.disabled=!0;let{error:n}=await o.rpc(`owner_revoke_reader_link`,{p_link_id:t});if(r.disabled=!1,n){C(`停用失败：${e(n)}`,`error`);return}C(`已停用这条试读链接`),await Z();return}let i=t.target.closest(`[data-view-reader-notes]`);if(i){let e=i.dataset.viewReaderNotes,t=L.annotations.find(t=>t.author_id===e);y(`invite-reader-dialog`),L.noteScope=`all`,document.querySelectorAll(`[data-scope]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.scope===`all`))),Q.renderNotes(),t&&ve(t.id)}}),u(`#invite-reader-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.currentTarget,r=n.querySelector(`button[type="submit"]`),i=u(`#invite-reader-message`),a=new FormData(n),s=a.get(`email`)?.toString().trim().toLowerCase(),c=a.get(`display_name`)?.toString().trim()||`试读读者`;r.disabled=!0,r.textContent=`发送中…`,i&&(i.textContent=``);let{error:l}=await o.rpc(`owner_invite_reader`,{p_version_id:S.id,p_email:s,p_display_name:c});if(l){r.disabled=!1,r.textContent=`发送邮件邀请`,i&&(i.textContent=`邀请失败：${e(l)}`,i.dataset.kind=`error`);return}let d=new URL(window.location.origin+window.location.pathname);d.search=S.book?.slug?`?mode=read&book=${encodeURIComponent(S.book.slug)}`:`?mode=read`;let{error:f}=await o.auth.signInWithOtp({email:s,options:{emailRedirectTo:d.href}});if(r.disabled=!1,r.textContent=`发送邮件邀请`,f){i&&(i.textContent=`已加进试读名单，但邮件没发出去：${e(f)}`,i.dataset.kind=`error`);return}n.reset(),i&&(i.textContent=`试读邮件已发到 ${s}。`,i.dataset.kind=`success`),await Z()}),document.querySelectorAll(`[data-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.switchBook;W(),!(!t||t===S.book?.slug)&&(n(`editor`,l.user.id,t),window.location.href=w(window.location.href,{bookSlug:t}))})}),u(`#open-books`)?.addEventListener(`click`,()=>{let e=u(`#book-menu`);if(!e)return;let t=e.hidden;W(),e.hidden=!t,u(`#open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),u(`#toggle-toc`)?.addEventListener(`click`,()=>{H.tocOpen=!H.tocOpen,U()}),u(`#toggle-notes`)?.addEventListener(`click`,()=>{H.notesOpen=!H.notesOpen,U()}),u(`#desk-back-top`)?.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),u(`#export-review`).addEventListener(`click`,()=>{W(),B({...be(),memberName:T(x.display_name,x.role)}),C(`批注已导出`,`success`)}),u(`#export-data`).addEventListener(`click`,()=>{W(),oe(be()),C(`备份已下载`,`success`)}),u(`#open-menu`).addEventListener(`click`,()=>{let e=u(`#desk-menu`),t=e.hidden;W(),e.hidden=!t,u(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),u(`#open-settings`).addEventListener(`click`,()=>g(`settings-dialog`)),b(u(`#desk-selbar`)),u(`#manuscript`).addEventListener(`mouseover`,e=>{let t=e.target.closest(`mark[data-note-id]`);document.querySelectorAll(`.note-card[data-hover="true"]`).forEach(e=>e.removeAttribute(`data-hover`)),t&&(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean).forEach(e=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.setAttribute(`data-hover`,`true`)})}),u(`#manuscript`).addEventListener(`mouseleave`,()=>{document.querySelectorAll(`.note-card[data-hover="true"]`).forEach(e=>e.removeAttribute(`data-hover`))}),u(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((L.overlapCursor.get(e)??-1)+1)%n.length;L.overlapCursor.set(e,t),r=n[t]}ve(r)}),u(`#previous-chapter`).addEventListener(`click`,()=>X(L.chapter.number-1)),u(`#next-chapter`).addEventListener(`click`,()=>X(L.chapter.number+1)),u(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&X(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>q(e.dataset.pane))),M.on(document,`click`,e=>{!e.target.closest(`.menu`)&&!e.target.closest(`.book-switch`)&&W()}),M.on(document,`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`){e.preventDefault(),_e.open();return}if(e.key===`Escape`){W();return}e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),X(L.chapter.number-1)):e.altKey&&e.key===`ArrowRight`?(e.preventDefault(),X(L.chapter.number+1)):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`[`?(H.tocOpen=!H.tocOpen,U()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`]`?(H.notesOpen=!H.notesOpen,U()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`n`&&L.selection&&(e.preventDefault(),e.stopPropagation(),setTimeout(()=>Q.openSelectionComposer(),0)))}),M.on(document,`selectionchange`,()=>{clearTimeout(L.selectionTimer),L.selectionTimer=setTimeout(ye,90)}),M.on(window,`scroll`,()=>{G();let e=u(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(ye)},{passive:!0}),M.on(window,`resize`,()=>{G();let e=u(`#desk-selbar`);e&&!e.hidden&&ye()}),ne(),re(),r(S.id,l.user.id,L.chapter.number),history.replaceState(null,``,c(window.location.href,{bookSlug:S.book?.slug,chapterNumber:L.chapter.number})),J(),pe(),await Promise.all([me(),Z()]);let Se=u(`#sync-state`),$=()=>{clearTimeout(L.refreshTimer),L.refreshTimer=setTimeout(()=>{me(),I&&u(`#invite-reader-dialog`)?.open&&Z()},180)};return L.channel=o.channel(`review-version-${S.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${S.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${S.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${S.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_progress`,filter:`version_id=eq.${S.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_note_shares`,filter:`version_id=eq.${S.id}`},$).subscribe(e=>{if(!Se)return;let t=e===`SUBSCRIBED`;Se.hidden=t,Se.dataset.status=t?`connected`:`connecting`,Se.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),M.addCleanup(()=>{clearTimeout(L.selectionTimer),clearTimeout(L.selectionHideTimer),clearTimeout(L.refreshTimer),clearTimeout(L.focusTimer),L.channel&&=(o.removeChannel(L.channel),null)}),{dispose:()=>M.dispose()}}export{de as mountDesk};