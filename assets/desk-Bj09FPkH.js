import{A as e,C as t,D as n,E as r,F as i,I as a,M as o,N as s,P as c,S as l,T as u,_ as d,a as f,b as p,c as m,d as h,f as g,g as _,h as v,i as y,j as b,l as x,m as S,n as C,o as w,p as T,r as E,s as ee,t as D,v as O,w as k,x as A,y as j}from"./index-CG9eakvv.js";import{a as M,c as N,d as te,i as P,l as F,n as I,o as ne,r as L,s as R,t as re,u as ie}from"./annotations-DOhaDhh5.js";function z(){return new Date().toISOString().slice(0,10).replaceAll(`-`,``)}function B(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function V(e){if(L(e))return`整章总评`;let t=F(e.block_id),n=e.end_block_id?F(e.end_block_id):t;return t&&n&&n!==t?`第 ${t}–${n} 段`:t?`第 ${t} 段`:e.block_id||`正文`}function H({bookTitle:e=`未命名作品`,chapters:t=[],notes:n=[],scope:r=`chapter`,currentChapter:i=null}){if(!n.length)return``;let a=new Map(t.map(e=>[e.id,e])),o=new Map(t.map((e,t)=>[e.id,t])),s=[...n].sort((e,t)=>{let n=(o.get(e.chapter_id)??0)-(o.get(t.chapter_id)??0);if(n!==0)return n;let r=+!L(e),i=+!L(t);return r===i?F(e.block_id)-F(t.block_id)||(e.start_offset??0)-(t.start_offset??0)||String(e.created_at).localeCompare(String(t.created_at)):r-i}),c=[r===`chapter`&&i?`### 《${e}》${M(i)} · 修改意见（共 ${s.length} 条）`:`### 《${e}》全书修改意见（共 ${s.length} 条）`,``],l=null,u=0;for(let e of s){let t=a.get(e.chapter_id);r!==`chapter`&&e.chapter_id!==l&&(l!==null&&c.push(``),c.push(`#### ${t?M(t):`未知章节`}`),l=e.chapter_id),u+=1;let n=V(e),i=P(e)?`读者划线`:`${e.category}｜${e.severity}`,o=P(e)?`（读者仅划线，未留文字）`:e.comment.trim();if(L(e))c.push(`${u}. [${n}｜${i}] ${o}`);else{let t=String(e.quote||``).replace(/\s+/g,` `).trim();c.push(`${u}. [${n}｜${i}]`),c.push(`   > 原文：「${t}」`),c.push(`   意见：${o}`)}}return c.join(`
`)}function ae({version:e,chapters:t,annotations:n,decisions:r,memberName:i}){let a=e.book?.title||`未命名作品`,o=new Map(t.map(e=>[e.id,e])),s=new Map(r.map(e=>[e.annotation_id,e])),c=[`# 《${a}》批注汇总`,``,`- 版本：${e.label}`,`- 正文集合指纹：${e.collection_sha256}`,`- 导出人：${A(i,`owner`)}`,`- 导出时间：${new Date().toLocaleString(`zh-CN`)}`,`- 批注总数：${n.length}`,``];for(let e of[...n].sort((e,t)=>(o.get(e.chapter_id)?.number||0)-(o.get(t.chapter_id)?.number||0)||e.created_at.localeCompare(t.created_at))){let t=o.get(e.chapter_id),n=s.get(e.id),r=V(e);c.push(`## ${t?M(t):`未知章节`}`,``,`- 类型：${e.kind===`highlight`?`读者划线`:e.category}`,`- 级别：${e.kind===`highlight`?`—`:e.severity}`,`- 记录人：${A(e.author_name)}`,`- 位置：${r}`,`- 处理：${n?.disposition??`待定`}`,``,...L(e)?[]:[`> ${e.quote.replace(/\n/g,`
> `)}`,``],e.comment,n?.response?`\n作者备注：${n.response}`:``,``)}B(`${a}-批注汇总-${z()}.md`,c.join(`
`),`text/markdown;charset=utf-8`)}function U(e){B(`${e.version?.book?.title||`未命名作品`}-批注备份-${z()}.json`,JSON.stringify({schema:3,exportedAt:new Date().toISOString(),...e},null,2),`application/json;charset=utf-8`)}var W={必须修:`must`,建议:`suggest`,疑问:`ask`},G=[`文笔`,`人物`,`对白`,`事实`,`推理`,`节奏`,`其他`],oe=[`必须修`,`建议`,`疑问`];function se({bookTitle:e,version:t,member:n,members:r,chapters:i,sessionUserId:a,isEditor:o,multiEditor:s,availableBooks:c=[]}){let l=c.length>1,u=A(n.display_name,n.role),f=o?`作者`:`同看`,p=u===f?u:`${u} · ${f}`,m=l?c.map(e=>`
      <button type="button" role="menuitemradio" aria-checked="${e.active}" data-switch-book="${b(e.slug)}" class="book-item${e.active?` is-active`:``}">
        <span class="book-item__seal" aria-hidden="true">${b(Array.from(e.title)[0]||`书`)}</span>
        <span class="book-item__info">
          <strong>《${b(e.title)}》</strong>
          <small>${e.hanCount?`${N(e.hanCount)} 字`:``}${e.label?`${e.hanCount?` · `:``}${b(e.label)}`:``}</small>
        </span>
        <span class="book-item__mark">${e.active?T(`check`):``}</span>
      </button>`).join(``):``,h=l?`
      <div class="book-switch">
        <button id="open-books" class="book-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="book-menu" title="切换作品">
          ${d(e)}
          <span class="book-trigger__text">
            <strong>《${b(e)}》</strong>
          </span>
          ${T(`chevronDown`)}
        </button>
        <div id="book-menu" class="book-pop" role="menu" aria-label="切换作品" hidden>
          <p class="book-pop__head">全部作品 · ${c.length} 本</p>
          <div class="book-pop__list">${m}</div>
        </div>
      </div>`:`
      <div class="book-static">
        ${d(e)}
        <strong>《${b(e)}》</strong>
      </div>`;return`
    <div class="desk">
      <header class="d-bar">
        <div class="d-left">
          <button id="toggle-toc" class="tool tool--icon d-pane-btn" type="button" aria-pressed="true" title="收起或展开目录（快捷键 [）" aria-label="切换目录栏">${T(`panelLeft`)}</button>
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
          <button id="open-search" class="tool" type="button" aria-haspopup="dialog" aria-label="搜索全文" title="搜索全文（Ctrl+K）">${T(`search`)}<span class="tool-label">搜索</span><kbd>Ctrl K</kbd></button>
          ${o?`<button id="open-dossier" class="tool" type="button" aria-pressed="false" aria-controls="dossier-drawer" aria-label="设定卷宗" title="查看人物、伏笔与大纲设定（快捷键 D）">${T(`dossier`)}<span class="tool-label">设定</span><kbd>D</kbd></button>`:``}
          ${o?`<button id="invite-reader" class="tool" type="button" aria-haspopup="dialog" aria-label="邀请试读" title="邀请朋友试读">${T(`send`)}<span class="tool-label">邀请试读</span></button>`:``}
          <button id="open-settings" class="tool tool--icon" type="button" aria-haspopup="dialog" aria-label="阅读设置" title="阅读设置">${T(`type`)}</button>
          <button id="toggle-notes" class="tool tool--icon d-pane-btn d-notes-toggle" type="button" aria-pressed="true" title="收起或展开批注栏（快捷键 ]）" aria-label="切换批注栏">${T(`panelRight`)}<b id="toggle-notes-count" hidden></b></button>
          <div class="menu">
            <button id="open-menu" class="tool tool--avatar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="desk-menu" aria-label="账号与导出" title="账号与导出">${w(r,a,u)}<span class="tool-label">${b(u)}</span></button>
            <div id="desk-menu" class="menu-pop" role="menu" aria-label="账号与导出" hidden>
              <p class="menu-pop__head">${b(p)}</p>
              <button id="export-review" type="button" role="menuitem">${T(`download`)}<span>导出批注</span><small>.md</small></button>
              <button id="export-data" type="button" role="menuitem">${T(`download`)}<span>导出备份</span><small>.json</small></button>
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
              <small>${i.length} 章 · ${N(t.han_count)} 字</small>
            </div>
            ${t.label?`<p class="version-caption" title="${b(t.label)}">${b(t.label)}</p>`:``}
          </div>
          <ol id="chapter-list" class="chapter-list"></ol>
          <div class="index-foot">
            <p class="status-legend">${s?`<span><i class="st" data-state="draft"></i>未提交</span><span><i class="st" data-state="done"></i>已提交</span><span><i class="st" data-state="open"></i>可对照</span>`:`<span><i class="st" data-state="draft"></i>未审</span><span><i class="st" data-state="done"></i>已审</span>`}</p>
          </div>
        </aside>

        <section class="paper-column" aria-labelledby="chapter-title">
          <div id="find-bar" class="find-bar" hidden>
            <span class="find-bar__query">${T(`search`)}<strong id="find-bar-text"></strong><small id="find-count"></small></span>
            <div class="find-bar__actions">
              <button id="find-prev" class="icon-button" type="button" aria-label="上一处">${T(`left`)}</button>
              <button id="find-next" class="icon-button" type="button" aria-label="下一处">${T(`right`)}</button>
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
                ${T(`left`)}
                <span class="turn-card__body"><small>上一章</small><strong id="previous-chapter-name"></strong></span>
              </button>
              <span id="chapter-position" class="turn-pos"></span>
              <button id="next-chapter" class="turn-card turn-card--next" type="button">
                <span class="turn-card__body"><small>下一章</small><strong id="next-chapter-name"></strong></span>
                ${T(`right`)}
              </button>
            </nav>
          </div>
        </section>

        <aside class="annotation-ledger" aria-label="批注">
          <div class="pane-head pane-head--ledger">
            <h2>批注 <small id="note-count">0</small></h2>
            <div class="ledger-head-actions">
              <button id="add-chapter-note" class="ledger-tool" type="button" title="记录本章整体意见（无需划词）">${T(`plus`)}<span>整章总评</span></button>
              <button id="copy-notes-ai" class="ledger-tool ledger-tool--accent" type="button" title="一键复制当前视图批注，直接粘贴发给 AI 定点修改">${T(`copy`)}<span>复制给AI</span></button>
              <span id="blind-badge" class="blind-badge" hidden>${T(`lock`)}<span>各自批注</span></span>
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
                <button id="close-composer" type="button" class="icon-button" aria-label="关闭批注输入">${T(`close`)}</button>
              </header>
              <blockquote id="selected-quote" class="quote"></blockquote>
              <fieldset class="field field--compact">
                <legend>类型</legend>
                <div class="chips">${G.map(e=>`<label class="chip-radio"><input type="radio" name="category" value="${e}" ${e===`文笔`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
              </fieldset>
              <fieldset class="field field--compact">
                <legend>级别</legend>
                <div class="seg seg--radio">${oe.map(e=>`<label data-severity="${W[e]}"><input type="radio" name="severity" value="${e}" ${e===`建议`?`checked`:``} /><span>${e}</span></label>`).join(``)}</div>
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

      <button id="desk-back-top" class="back-top" type="button" aria-label="回到顶部" title="回到顶部" hidden>${T(`up`)}</button>

      <nav class="mobile-tabs" aria-label="切换面板">
        <button type="button" data-pane="chapters" aria-pressed="false">${T(`list`)}<span>目录</span></button>
        <button type="button" data-pane="text" aria-pressed="true">${T(`book`)}<span>正文</span></button>
        <button type="button" data-pane="notes" aria-pressed="false">${T(`note`)}<span>批注</span><b id="mobile-note-count" hidden></b></button>
      </nav>

      <div id="desk-selbar" class="selbar" role="toolbar" aria-label="选中文字" hidden>
        <button id="selbar-annotate" type="button" data-for="ok">${T(`note`)}<span>添加批注</span><kbd>N</kbd></button>
        <span class="selbar-hint" data-for="locked">本章已锁定</span>
      </div>

      ${o?`
      <div id="dossier-drawer" class="dossier-drawer" role="region" aria-label="作品设定卷宗" hidden>
        <div id="dossier-backdrop" class="dossier-backdrop" aria-hidden="true"></div>
        <aside class="dossier-panel">
          <header class="dossier-head">
            <div class="dossier-head__title">
              <h2>《${b(e)}》设定卷宗</h2>
              <span class="dossier-head__badge">仅作者可见</span>
            </div>
            <div class="dossier-head__actions">
              <button id="dossier-quick-note" class="ledger-tool" type="button" title="发现疏漏时快速记到本章整章总评">${T(`plus`)}<span>记本章疏漏</span></button>
              <button id="close-dossier" type="button" class="icon-button" aria-label="关闭设定卷宗" title="关闭（Esc 或 D）">${T(`close`)}</button>
            </div>
          </header>
          <div class="dossier-search-bar">
            <label class="dossier-search">
              ${T(`search`)}
              <input id="dossier-search" type="search" autocomplete="off" placeholder="搜人物、年龄、时间线、伏笔、EX 编号…" />
            </label>
            <div id="dossier-hit-nav" class="dossier-hit-nav" hidden>
              <small id="dossier-hit-count"></small>
              <button id="dossier-hit-prev" class="icon-button" type="button" aria-label="上一处">${T(`left`)}</button>
              <button id="dossier-hit-next" class="icon-button" type="button" aria-label="下一处">${T(`right`)}</button>
            </div>
          </div>
          <div id="dossier-tabs" class="dossier-tabs" role="tablist" aria-label="设定分类"></div>
          <div id="dossier-jumps" class="dossier-jumps" aria-label="小节跳转" hidden></div>
          <p id="dossier-doc-meta" class="dossier-doc-meta"></p>
          <div id="dossier-body" class="dossier-body"></div>
        </aside>
      </div>`:``}
    </div>

    ${o?`
    <dialog id="invite-reader-dialog" class="sheet sheet--invite" aria-labelledby="invite-title">
      <section class="sheet-body">
        <header class="sheet-head"><h2 id="invite-title">邀请朋友试读</h2><button type="button" class="icon-button" data-close aria-label="关闭">${T(`close`)}</button></header>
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
          <label class="find find--big">${T(`search`)}<input id="dialog-search" type="search" autocomplete="off" placeholder="搜索本章或全书内容…" /><kbd>Esc</kbd></label>
        </header>
        <div id="search-results" class="search-results"><p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p></div>
      </section>
    </dialog>

    ${C()}
    ${j}`}function ce({state:e,onCloseMenu:t,onNavigateChapter:n,onPatchHighlights:r}){function i(t){let n=[...document.querySelectorAll(`#manuscript mark.find-hit`)];if(!n.length)return;let r=m(t,0,n.length-1);e.findIndex=r,n.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===r)),n[r].scrollIntoView({block:`center`,behavior:`smooth`});let i=f(`#find-count`);i&&(i.textContent=`${r+1}/${n.length}`)}function a(t){e.findQuery=t,e.findIndex=0,r(t,{force:!0}),t&&requestAnimationFrame(()=>i(0))}function o(){e.findQuery=``,e.findIndex=0,r(``,{force:!0})}function s(t){let n=f(`#search-results`);if(!t){n.innerHTML=`<p class="search-empty">输入人名、物件或句子，可搜本章与全书。</p>`;return}let r=t.toLocaleLowerCase(`zh-CN`),i=0,a=e.chapters.flatMap(n=>{let a=n.content.toLocaleLowerCase(`zh-CN`),o=a.indexOf(r),s=n.title.toLocaleLowerCase(`zh-CN`).includes(r);if(o<0&&!s)return[];let c=0;for(let e=o;e>=0;e=a.indexOf(r,e+r.length))c+=1;return i+=c,o<0&&(o=0),[{chapter:n,isCurrent:n.id===e.chapter.id,count:c,snippet:n.content.slice(Math.max(0,o-30),Math.min(n.content.length,o+t.length+56)).replace(/\s+/g,` `)}]});a.sort((e,t)=>Number(t.isCurrent)-Number(e.isCurrent)||e.chapter.number-t.chapter.number),n.innerHTML=a.length?`<p class="search-summary">找到 ${i} 处（共 ${a.length} 章）</p>`+a.map(({chapter:e,isCurrent:n,count:r,snippet:i})=>`<button type="button" data-result="${e.number}"><span class="search-title"><strong>${b(M(e))}${n?`<em class="search-tag">本章</em>`:``}</strong><small>${r} 处</small></span><span class="search-snippet">${c(i,t)}</span></button>`).join(``):`<p class="search-empty">没找到“${b(t)}”，换个词试试。</p>`}function l(n=``){t(),v(`search-dialog`),requestAnimationFrame(()=>{let t=f(`#dialog-search`);if(!t)return;let r=n.trim()||(t.value?``:e.findQuery);r&&(t.value=r,s(r)),t.focus(),t.select()})}return f(`#open-search`).addEventListener(`click`,l),f(`#dialog-search`).addEventListener(`input`,e=>s(e.target.value.trim())),f(`#find-prev`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex-1+t.length)%t.length)}),f(`#find-next`).addEventListener(`click`,()=>{let t=document.querySelectorAll(`#manuscript mark.find-hit`);t.length&&i((e.findIndex+1)%t.length)}),f(`#find-clear`).addEventListener(`click`,o),f(`#search-results`).addEventListener(`click`,t=>{let r=t.target.closest(`[data-result]`);if(!r)return;let i=f(`#dialog-search`).value.trim(),o=Number(r.dataset.result);x(`search-dialog`),o!==e.chapter.number&&n(o),a(i)}),{open:l,clear:o}}function le(e,t){let n=document.querySelector(`#note-form input[name="${e}"][value="${t}"]`);n&&(n.checked=!0)}function ue(e){return document.querySelector(`#note-form input[name="${e}"]:checked`)?.value}function K(e){let t=f(`#note-error`);t&&(t.textContent=e,t.dataset.kind=e?`error`:``)}function de(e){try{let t=JSON.parse(localStorage.getItem(e)||`[]`);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function q(e,t){try{localStorage.setItem(e,JSON.stringify([...t]))}catch{}}function fe({state:n,session:r,member:i,version:o,bookTitle:s,isChapterSubmitted:c,canCompareChapter:u,onHideSelbar:d,onDataChanged:m,onLocateNote:h,onSetMobilePane:g,onEnsureNotesVisible:_,onHoverNote:y,onCopyText:S,onReviewStatusChanged:C}){let E=`zensia-solo-reviewed-v1:${o.id}:${r.user.id}`,ee=`zensia-solo-resolved-v1:${o.id}:${r.user.id}`,D=de(E),k=de(ee);function j(){return p(n.members).length<=1}function M(e){return c(e)?!0:j()&&D.has(e)}function N(e,t){return t&&(t.disposition===`采纳`||t.disposition===`不采纳`||t.disposition===`已解决`)?!0:j()&&k.has(e.id)}function te(e){return l(i.role)?!t(n.members,e.author_id)||u(e.chapter_id):!1}function R(){let e=new Map(n.decisions.map(e=>[e.annotation_id,e]));return n.annotations.filter(e=>n.noteScope===`all`||e.chapter_id===n.chapter.id).filter(r=>n.noteFilter===`must`?r.severity===`必须修`&&t(n.members,r.author_id):n.noteFilter===`reader`?!t(n.members,r.author_id):n.noteFilter!==`open`||!N(r,e.get(r.id)))}function ie(e){let t=new Map(n.chapters.map((e,t)=>[e.id,t]));return[...e].sort((e,r)=>{if(n.noteScope===`all`){let n=(t.get(e.chapter_id)??0)-(t.get(r.chapter_id)??0);if(n!==0)return n}let i=+!L(e),a=+!L(r);return i===a?F(e.block_id)-F(r.block_id)||(e.start_offset??0)-(r.start_offset??0)||String(e.created_at).localeCompare(String(r.created_at)):i-a})}function z({title:e,selection:t,editId:r=null,category:i=null,severity:a=`建议`,comment:o=``}){n.editId=r,n.selection=t,d(),_?.();let s=f(`#note-composer`);if(!s)return;let c=t?.blockId===I;f(`#note-composer-title`).textContent=e;let l=f(`#selected-quote`);l&&(l.hidden=c,l.textContent=c?``:t?.quote||``),le(`category`,i||(c?`节奏`:n.lastCategory||`文笔`)),le(`severity`,a||`建议`);let u=f(`#note-comment`);u&&(u.placeholder=c?`写下对本章节奏、结构或整体感觉的意见…`:`写下修改建议或疑问…`,u.value=o||``),K(``),s.hidden=!1,window.matchMedia(`(max-width: 63.99rem)`).matches&&g(`notes`),requestAnimationFrame(()=>{u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))})}function B(){let e=f(`#note-composer`);e&&(e.hidden=!0),n.editId=null,n.selection=null,K(``)}function V(){n.selection&&z({title:`添加批注`,selection:n.selection,category:n.lastCategory||`文笔`,severity:`建议`,comment:``})}function ae(){if(c(n.chapter.id)){O(`本章已锁定，无法再添批注`);return}z({title:`整章总评 · ${ne(n.chapter)}`,selection:{chapterId:n.chapter.id,blockId:I,endBlockId:I,startOffset:null,endOffset:null,prefix:null,suffix:null,quote:`整章总评`},category:`节奏`,severity:`建议`,comment:``})}function U(){let e=f(`#notes-list`);if(!e)return;let i=new Map(n.decisions.map(e=>[e.annotation_id,e])),a=n.annotations.filter(e=>e.chapter_id===n.chapter.id).length,o=n.annotations.some(e=>!t(n.members,e.author_id)),s=document.querySelector(`#note-filters [data-filter="reader"]`);s&&(s.hidden=!o,!o&&n.noteFilter===`reader`&&(n.noteFilter=`all`,document.querySelectorAll(`#note-filters [data-filter]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.filter===`all`))}))),f(`#note-count`).textContent=String(a);let l=f(`#mobile-note-count`);l&&(l.hidden=a===0,l.textContent=String(a));let u=f(`#toggle-notes-count`);u&&(u.hidden=a===0,u.textContent=String(a));let d=R(),p=f(`#copy-notes-ai`);p&&(p.disabled=d.length===0);let m=ie(d),h=j();e.innerHTML=m.map(e=>{let a=n.chapters.find(t=>t.id===e.chapter_id),o=e.author_id===r.user.id,s=i.get(e.id),l=te(e),u=!t(n.members,e.author_id),d=L(e),f=N(e,s),p=u?`reader`:W[e.severity]||`ask`,m=u&&P(e),g=m?`仅划线`:e.comment,_=A(e.author_name,u?`reviewer`:`owner`),v=!!(s&&(!l||s.response)),y=d?0:F(e.block_id);return`<article class="note-card" data-note-id="${b(e.id)}" data-own="${o}" data-severity="${p}" data-chapter-note="${d}" data-resolved="${f}" ${e.id===n.focusNoteId?`data-focus="true"`:``}>
        <header class="note-meta">
          ${d?`<span class="sev sev--chapter">整章总评</span>`:``}
          ${u?`<span class="sev sev--reader">读者笔记</span>`:`<span class="sev sev--${p}">${b(e.severity)}</span><span class="note-cat">${b(e.category)}</span>`}
          ${y?`<span class="note-para">P${y}</span>`:``}
          ${n.noteScope===`all`&&a?`<span class="note-where">${b(ne(a))}</span>`:``}
          <span class="note-who">${w(n.members,e.author_id,_)}${o?`我`:b(_)}</span>
        </header>
        ${d?``:`<blockquote class="quote quote--${o?`own`:`peer`}">${b(e.quote)}</blockquote>`}
        <p class="note-body${m?` note-body--quiet`:``}">${b(g)}</p>
        ${v?`<p class="decision-line" data-disposition="${s.disposition===`采纳`?`accept`:`reject`}">${T(s.disposition===`采纳`?`check`:`close`)}<span>${b(s.disposition)}${s.response?` · ${b(s.response)}`:``}</span></p>`:``}
        <footer class="note-actions">
          ${d?``:`<button type="button" data-action="locate">看原文</button>`}
          ${o&&!c(e.chapter_id)?`<button type="button" data-action="edit">编辑</button><button type="button" data-action="delete" class="danger">删除</button>`:``}
          ${h&&o?`<span class="spacer"></span><button type="button" class="resolve-btn" data-action="toggle-resolve" aria-pressed="${f}">${T(`check`)}<span>${f?`已处理`:`标已处理`}</span></button>`:``}
          ${l?`<span class="spacer"></span><span class="decide" role="group" aria-label="处理意见"><button type="button" data-action="accept" aria-pressed="${s?.disposition===`采纳`}">采纳</button><button type="button" data-action="reject" aria-pressed="${s?.disposition===`不采纳`}">不采纳</button></span>`:``}
        </footer>
      </article>`}).join(``)||`<div class="empty">${T(`note`)}<p>${n.noteFilter===`all`?n.noteScope===`chapter`?`这一章还没有批注`:`全书还没有批注`:`当前筛选下没有批注`}</p><p class="empty__sub">${n.noteFilter===`all`?n.noteScope===`chapter`&&!c(n.chapter.id)?`选中正文就能记一笔，或点右上「整章总评」。`:``:`切回「全部」可查看其他条目。`}</p></div>`}function G(){let e=f(`#submission-state`);if(!e)return;let i=n.submissions.filter(e=>e.chapter_id===n.chapter.id),a=i.some(e=>e.user_id===r.user.id),o=p(n.members),s=o.length<=1,c=u(n.chapter.id),l=M(n.chapter.id),d=f(`#submit-chapter`),m=f(`#submit-help`);if(s)a?(d.disabled=!0,d.dataset.reviewed=`true`,d.innerHTML=`${T(`check`)}<span>本章已锁定</span>`,m.textContent=`该章曾以旧模式提交锁定。`,m.hidden=!1):(d.disabled=!1,d.dataset.reviewed=String(l),d.innerHTML=l?`${T(`check`)}<span>已审阅（点击取消）</span>`:`标为已审`,m.textContent=l?`可随时继续添改批注，不影响修改。`:`仅标记审阅进度，不锁定本章批注。`,m.hidden=!1);else{d.disabled=a,d.dataset.reviewed=String(a),d.innerHTML=a?`${T(`check`)}<span>本章已提交</span>`:`提交本章`;let e=a?c?``:`等其他人也提交后就能对照批注。`:`提交后不再改动，大家都提交后开放对照。`;m.textContent=e,m.hidden=!e}let h=f(`#add-chapter-note`);h&&(h.disabled=a);let g=f(`#blind-badge`);g&&(g.hidden=s,g.innerHTML=c?`${T(`eye`)}<span>可对照</span>`:`${T(`lock`)}<span>各自批注</span>`,g.dataset.open=String(c));let _=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&!t(n.members,e.author_id)).length,v=!s;if(e.hidden=!v&&_===0,e.hidden)e.innerHTML=``;else{let t=o.some(e=>e.user_id===r.user.id)?o:[...o,...n.members.filter(e=>e.user_id===r.user.id)];e.innerHTML=`${v?`<ul class="people">${t.map(e=>{let t=e.user_id===r.user.id,o=i.some(t=>t.user_id===e.user_id),s=o?`已提交`:t?`在看`:a?`还没交`:`未公开`,c=o?`done`:t?`draft`:a?`waiting`:`sealed`,l=A(e.display_name,e.role);return`<li data-state="${c}">${w(n.members,e.user_id,l)}<span class="people__name">${t?`我`:b(l)}</span><span class="people__state">${s}</span></li>`}).join(``)}</ul>`:``}${_?`<p class="reader-note-line">${T(`mark`)}<span>试读笔记 ${_} 条</span></p>`:``}`}let y=s?n.chapters.filter(e=>M(e.id)).length:new Set(n.submissions.filter(e=>e.user_id===r.user.id).map(e=>e.chapter_id)).size;f(`#review-progress`).textContent=`${s?`已审`:`已提交`} ${y}/${n.chapters.length}`;let x=f(`#review-progress-bar`);x&&(x.style.transform=`scaleX(${n.chapters.length?y/n.chapters.length:0})`)}return f(`#selbar-annotate`)?.addEventListener(`click`,V),f(`#add-chapter-note`)?.addEventListener(`click`,ae),f(`#close-composer`)?.addEventListener(`click`,B),f(`#cancel-note`)?.addEventListener(`click`,B),f(`#copy-notes-ai`)?.addEventListener(`click`,async()=>{let e=R();if(!e.length)return O(`当前没有可复制的批注`);let t=H({bookTitle:s,chapters:n.chapters,notes:e,scope:n.noteScope,currentChapter:n.chapter}),r=await S?.(t);O(r?`已复制 ${e.length} 条批注，直接粘贴发给 AI 即可`:`剪贴板受限，请改用右上角菜单导出 .md`,r?`success`:`error`)}),f(`#notes-list`).addEventListener(`mouseover`,e=>{let t=e.target.closest(`[data-note-id]`);y?.(t?t.dataset.noteId:null)}),f(`#notes-list`).addEventListener(`mouseleave`,()=>y?.(null)),f(`#notes-list`).addEventListener(`click`,async t=>{let i=t.target.closest(`[data-note-id]`);if(!i)return;let s=n.annotations.find(e=>e.id===i.dataset.noteId);if(!s)return;let c=t.target.closest(`[data-action]`);if(!c){!t.target.closest(`button, a`)&&!L(s)&&h(s);return}let l=c.dataset.action;if(l===`locate`)h(s);else if(l===`toggle-resolve`)k.has(s.id)?k.delete(s.id):k.add(s.id),q(ee,k),U();else if(l===`edit`)z({title:L(s)?`编辑整章总评`:`编辑批注`,editId:s.id,selection:{quote:s.quote,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,chapterId:s.chapter_id},category:s.category,severity:s.severity,comment:s.comment});else if(l===`delete`){let{error:t}=await a.from(`annotations`).delete().eq(`id`,s.id);if(t)return O(`删除失败：${e(t)}`,`error`);k.delete(s.id),q(ee,k),n.editId===s.id&&B(),await m(),O(`已删除批注`,``,{duration:6e3,action:{label:`撤销`,run:async()=>{let t=await re({base:{versionId:s.version_id,authorId:s.author_id,authorName:s.author_name,category:s.category,severity:s.severity,comment:s.comment},anchor:{chapterId:s.chapter_id,blockId:s.block_id,endBlockId:s.end_block_id||s.block_id,startOffset:s.start_offset,endOffset:s.end_offset,prefix:s.prefix,suffix:s.suffix,quote:s.quote},kind:s.kind||`review`});if(t.error)return O(`恢复失败：${e(t.error)}`,`error`);await m(),O(`已恢复`,`success`)}}})}else if(l===`accept`||l===`reject`){let t=l===`accept`?`采纳`:`不采纳`,{error:n}=await a.from(`annotation_decisions`).upsert({annotation_id:s.id,version_id:o.id,decided_by:r.user.id,disposition:t},{onConflict:`annotation_id`});if(n)return O(`没能保存：${e(n)}`,`error`);await m()}}),document.querySelectorAll(`[data-scope]`).forEach(e=>e.addEventListener(`click`,()=>{n.noteScope=e.dataset.scope,document.querySelectorAll(`[data-scope]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),U()})),document.querySelectorAll(`#note-filters [data-filter]`).forEach(e=>e.addEventListener(`click`,()=>{n.noteFilter=e.dataset.filter,document.querySelectorAll(`#note-filters [data-filter]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),U()})),f(`#note-form`).addEventListener(`submit`,async t=>{t.preventDefault();let a=t.currentTarget.querySelector(`[type='submit']`),s=f(`#note-comment`).value.trim();if(!s)return K(`请填写修改建议或疑问。`);if(!n.selection)return K(`刚才选中的文字位置变了，关掉重选一下就好。`);let c=ue(`category`)||`其他`;n.selection.blockId!==`chapter`&&(n.lastCategory=c),a.disabled=!0,a.textContent=`保存中…`;let l=!!n.editId,u=await re({base:{versionId:o.id,authorId:r.user.id,authorName:A(i.display_name,i.role),category:c,severity:ue(`severity`)||`建议`,comment:s},anchor:n.selection,kind:`review`,editId:n.editId});if(a.disabled=!1,a.textContent=`保存`,u.error)return K(`保存失败：${e(u.error)}`);B(),window.getSelection()?.removeAllRanges(),await m(),O(l?`已更新`:`已保存`,`success`)}),f(`#note-comment`).addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)?(e.preventDefault(),f(`#note-form`).requestSubmit()):e.key===`Escape`&&(e.preventDefault(),B())}),f(`#submit-chapter`).addEventListener(`click`,()=>{if(j()){if(c(n.chapter.id))return;D.has(n.chapter.id)?(D.delete(n.chapter.id),O(`已取消本章已审标记`)):(D.add(n.chapter.id),O(`已标记本章已审`,`success`)),q(E,D),G(),C?.();return}let e=n.annotations.filter(e=>e.chapter_id===n.chapter.id&&e.author_id===r.user.id).length;f(`#submit-copy`).textContent=`你在${ne(n.chapter)}留了 ${e} 条批注。提交后就不能再改了，等大家都提交后一起对照。`,v(`submit-dialog`)}),f(`#confirm-submit`).addEventListener(`click`,async t=>{t.preventDefault();let i=f(`#confirm-submit`);i.disabled=!0;let{error:s}=await a.from(`chapter_submissions`).insert({version_id:o.id,chapter_id:n.chapter.id,user_id:r.user.id});if(i.disabled=!1,x(`submit-dialog`),s)return O(`提交失败：${e(s)}`,`error`);await m(),O(`本章已提交`,`success`)}),{renderNotes:U,renderSubmissionState:G,openSelectionComposer:V,openChapterNoteComposer:ae,closeComposer:B,isChapterReviewed:M}}var J=`author-notes`;async function pe(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t);return[...new Uint8Array(n)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}function me(e,t){if(!e||!t)return 0;let n=e.toLocaleLowerCase(`zh-CN`),r=t.toLocaleLowerCase(`zh-CN`),i=0;for(let e=n.indexOf(r);e>=0;e=n.indexOf(r,e+r.length))i+=1;return i}function he({version:t,bookTitle:n,isEditor:r,onCopyText:s,onQuickChapterNote:c}){let l=f(`#dossier-drawer`);if(!r||!l)return{isOpen:()=>!1,open:()=>{},close:()=>{},toggle:()=>{}};let u={open:!1,loaded:!1,loading:!1,dossiers:[],activeSlug:``,query:``,hitIndex:0,editingNotes:!1};function d(){return t.book?.id||null}function p(){let e=u.dossiers.filter(e=>e.slug!==J),t=u.dossiers.find(e=>e.slug===J)||{slug:J,kind:`extra`,title:`自查备忘`,source_path:`书房在线备忘（不随同步覆盖）`,content:``,sort_order:99,isVirtual:!0};return[...e,t]}function h(){let e=p();return e.find(e=>e.slug===u.activeSlug)||e[0]||null}function g(e){let t=[...l.querySelectorAll(`#dossier-body mark`)],n=f(`#dossier-hit-count`),r=f(`#dossier-hit-prev`),i=f(`#dossier-hit-next`);if(!t.length){n&&(n.textContent=u.query?`本页无匹配`:``),r&&(r.disabled=!0),i&&(i.disabled=!0);return}let a=m(e,0,t.length-1);u.hitIndex=a,t.forEach((e,t)=>e.classList.toggle(`is-current-hit`,t===a)),t[a].scrollIntoView({block:`center`,behavior:`smooth`}),n&&(n.textContent=`${a+1}/${t.length}`),r&&(r.disabled=t.length<=1),i&&(i.disabled=t.length<=1)}function _(){let e=f(`#dossier-tabs`);if(!e)return;let t=p();t.some(e=>e.slug===u.activeSlug)||(u.activeSlug=t[0]?.slug||J),e.innerHTML=t.map(e=>{let t=u.query?me(e.content,u.query):0,n=u.query?`<small class="dossier-tab__hits${t?` has-hits`:``}">${t}</small>`:e.slug===J&&e.content?`<small class="dossier-tab__dot" aria-hidden="true"></small>`:``;return`<button type="button" role="tab" data-dossier-slug="${b(e.slug)}" aria-selected="${e.slug===u.activeSlug}">${b(e.title)}${n}</button>`}).join(``)}function v(){let e=f(`#dossier-body`),t=f(`#dossier-jumps`),r=f(`#dossier-doc-meta`),a=f(`#dossier-hit-nav`);if(!e)return;if(u.loading){t&&(t.hidden=!0),r&&(r.textContent=``),e.innerHTML=`<div class="dossier-empty"><p>正在读取《${b(n)}》设定卷宗…</p></div>`;return}let c=h();if(!c){t&&(t.hidden=!0),e.innerHTML=`<div class="dossier-empty"><p>还没有同步这本书的设定卷宗。</p><p class="dossier-empty__sub">在本地运行 <code>npm run import:dossiers</code> 即可同步人物、伏笔与大纲。</p></div>`;return}let l=c.slug===J;if(a&&(a.hidden=!u.query||l&&u.editingNotes),r&&(r.textContent=l?`仅作者可见 · 随时记录忘掉的伏笔、人名或复盘疏漏，自动云端保存`:c.source_path?`来源：${c.source_path}`:``),l&&(u.editingNotes||!c.content.trim())){t&&(t.hidden=!0),e.innerHTML=`
        <form id="dossier-memo-form" class="dossier-memo-form">
          <textarea id="dossier-memo-input" rows="16" placeholder="记下你复盘时发现的设定疏漏、要补的伏笔、人物年龄/时间线提醒…（支持 Markdown 列表与表格）">${b(c.content||``)}</textarea>
          <p id="dossier-memo-error" class="form-message" role="alert"></p>
          <div class="dossier-memo-actions">
            <span class="hint"><kbd>Ctrl</kbd>+<kbd>↵</kbd> 保存</span>
            <span class="spacer"></span>
            ${c.content.trim()?`<button id="dossier-memo-cancel" class="button button--sm" type="button">取消</button>`:``}
            <button class="button button--accent button--sm" type="submit">保存备忘</button>
          </div>
        </form>`;let n=f(`#dossier-memo-form`),r=f(`#dossier-memo-input`);f(`#dossier-memo-cancel`)?.addEventListener(`click`,()=>{u.editingNotes=!1,v()}),r?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),n?.requestSubmit())}),n?.addEventListener(`submit`,y);return}let d=o(c.content);t&&(d.length>1?(t.hidden=!1,t.innerHTML=d.map(e=>`<button type="button" data-jump-sec="${b(e.id)}">${b(e.label)}</button>`).join(``)):(t.hidden=!0,t.innerHTML=``)),e.innerHTML=`${l?`<div class="dossier-memo-bar">
          <button id="dossier-memo-edit" class="ledger-tool" type="button">编辑备忘</button>
          <button id="dossier-memo-copy" class="ledger-tool ledger-tool--accent" type="button">${T(`copy`)}<span>复制备忘给AI</span></button>
        </div>`:``}<div class="md-doc">${i(c.content,u.query)}</div>`,e.scrollTop=0,l&&(f(`#dossier-memo-edit`)?.addEventListener(`click`,()=>{u.editingNotes=!0,v()}),f(`#dossier-memo-copy`)?.addEventListener(`click`,async()=>{let e=`### 《${n}》作者自查与设定补充备忘\n\n${c.content.trim()}`,t=await s?.(e);O(t?`已复制设定备忘，直接发给 AI 即可`:`复制失败`,t?`success`:`error`)})),u.query&&(u.hitIndex=0,requestAnimationFrame(()=>g(0)))}async function y(t){t.preventDefault();let n=d();if(!n)return;let r=t.currentTarget.querySelector(`[type="submit"]`),i=f(`#dossier-memo-error`),o=f(`#dossier-memo-input`)?.value?.trim()||``;if(r.disabled=!0,r.textContent=`保存中…`,i&&(i.textContent=``),!o){let{error:t}=await a.from(`book_dossiers`).delete().eq(`book_id`,n).eq(`slug`,J);if(r.disabled=!1,r.textContent=`保存备忘`,t){i&&(i.textContent=`没能清空：${e(t)}`,i.dataset.kind=`error`);return}u.dossiers=u.dossiers.filter(e=>e.slug!==J),u.editingNotes=!1,_(),v(),O(`备忘已清空`);return}let s=await pe(o),{data:c,error:l}=await a.from(`book_dossiers`).upsert({book_id:n,slug:J,kind:`extra`,title:`自查备忘`,source_path:`书房在线备忘`,content:o,content_sha256:s,sort_order:99},{onConflict:`book_id,slug`}).select(`*`).single();if(r.disabled=!1,r.textContent=`保存备忘`,l){i&&(i.textContent=`保存失败：${e(l)}`,i.dataset.kind=`error`);return}u.dossiers=[...u.dossiers.filter(e=>e.slug!==J),c],u.editingNotes=!1,_(),v(),O(`设定备忘已云端保存`,`success`)}async function x(){let t=d();if(!t||u.loading)return;u.loading=!0,v();let{data:n,error:r}=await a.from(`book_dossiers`).select(`id,slug,kind,title,source_path,content,sort_order,updated_at`).eq(`book_id`,t).order(`sort_order`);u.loading=!1,r?(O(`设定卷宗加载失败：${e(r)}`,`error`),u.dossiers=[]):(u.dossiers=n||[],u.loaded=!0),_(),v()}function S(){u.open=!0,l.hidden=!1,f(`#open-dossier`)?.setAttribute(`aria-pressed`,`true`),u.loaded?(_(),v()):x()}function C(){u.open&&(u.open=!1,l.hidden=!0,f(`#open-dossier`)?.setAttribute(`aria-pressed`,`false`))}function w(){u.open?C():S()}f(`#open-dossier`)?.addEventListener(`click`,w),f(`#close-dossier`)?.addEventListener(`click`,C),f(`#dossier-backdrop`)?.addEventListener(`click`,C),f(`#dossier-quick-note`)?.addEventListener(`click`,()=>{C(),c?.()}),f(`#dossier-tabs`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-dossier-slug]`);t&&(u.activeSlug=t.dataset.dossierSlug,u.editingNotes=!1,_(),v())}),f(`#dossier-jumps`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-jump-sec]`);t&&l.querySelector(`#${CSS.escape(t.dataset.jumpSec)}`)?.scrollIntoView({behavior:`smooth`,block:`start`})});let E=null;return f(`#dossier-search`)?.addEventListener(`input`,e=>{clearTimeout(E);let t=e.target.value.trim();E=setTimeout(()=>{u.query=t,u.hitIndex=0,_(),v()},140)}),f(`#dossier-hit-prev`)?.addEventListener(`click`,()=>{let e=l.querySelectorAll(`#dossier-body mark`);e.length&&g((u.hitIndex-1+e.length)%e.length)}),f(`#dossier-hit-next`)?.addEventListener(`click`,()=>{let e=l.querySelectorAll(`#dossier-body mark`);e.length&&g((u.hitIndex+1)%e.length)}),{isOpen:()=>u.open,open:S,close:C,toggle:w}}async function Y({app:t,session:i,member:o,version:d,chapters:C,members:T,availableBooks:j=[],initialChapterNumber:M}){let P=h(),F=d.book?.title||`未命名作品`,I=l(o.role),L={chapters:C,chapter:C.find(e=>e.number===M)||C[0],blocks:[],members:T,annotations:[],submissions:[],decisions:[],readerLinks:[],readerProgress:[],readerShares:[],selection:null,editId:null,noteScope:`chapter`,noteFilter:`all`,mobilePane:`text`,focusNoteId:null,findQuery:``,findIndex:0,lastCategory:`文笔`,pendingHighlightPatch:!1,selectionTimer:null,selectionHideTimer:null,refreshTimer:null,focusTimer:null,overlapCursor:new Map,channel:null};function re(e){return L.submissions.some(t=>t.chapter_id===e&&t.user_id===i.user.id)}function z(e){let t=p(L.members),n=L.submissions.filter(t=>t.chapter_id===e);return t.length>0&&t.every(e=>n.some(t=>t.user_id===e.user_id))}function B(e){return p(L.members).length>1&&z(e)?`open`:Q?.isChapterReviewed(e)?`done`:`draft`}let V=`zensia-desk-layout-v1`,H=(()=>{try{let e=JSON.parse(localStorage.getItem(V)||`{}`);return{tocOpen:e.tocOpen!==!1,notesOpen:e.notesOpen!==!1}}catch{return{tocOpen:!0,notesOpen:!0}}})(),W=()=>{document.body.dataset.tocOpen=String(H.tocOpen),document.body.dataset.notesOpen=String(H.notesOpen),f(`#toggle-toc`)?.setAttribute(`aria-pressed`,String(H.tocOpen)),f(`#toggle-notes`)?.setAttribute(`aria-pressed`,String(H.notesOpen));try{localStorage.setItem(V,JSON.stringify(H))}catch{}};document.body.dataset.mode=`desk`,document.body.dataset.mobilePane=L.mobilePane,t.innerHTML=se({bookTitle:F,version:d,member:o,members:T,chapters:C,sessionUserId:i.user.id,isEditor:I,multiEditor:p(T).length>1,availableBooks:j}),W();function G(){let e=f(`#desk-menu`);e&&!e.hidden&&(e.hidden=!0,f(`#open-menu`)?.setAttribute(`aria-expanded`,`false`));let t=f(`#book-menu`);t&&!t.hidden&&(t.hidden=!0,f(`#open-books`)?.setAttribute(`aria-expanded`,`false`))}function oe(){let e=f(`#desk-read-progress`),t=f(`#desk-back-top`),n=document.scrollingElement?.scrollTop??window.scrollY;if(t&&(t.hidden=n<480),!e)return;let r=f(`#manuscript`);if(!r)return;let i=r.offsetTop-window.innerHeight*.25,a=Math.max(1,r.offsetHeight-window.innerHeight*.5);e.style.transform=`scaleX(${m((n-i)/a,0,1).toFixed(4)})`}function le(){clearTimeout(L.selectionHideTimer);let e=f(`#desk-selbar`);e&&(e.hidden=!0)}function ue(){clearTimeout(L.selectionHideTimer),L.selectionHideTimer=setTimeout(()=>{let e=f(`#desk-selbar`);e&&(e.hidden=!0),L.selection=null,L.pendingHighlightPatch&&(L.pendingHighlightPatch=!1,J(L.findQuery))},220)}function K(e){L.mobilePane=e,document.body.dataset.mobilePane=e,document.querySelectorAll(`[data-pane]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.pane===e)))}function de(e){let t=e.author_id===i.user.id,n=L.decisions.find(t=>t.annotation_id===e.id);return[t?`hl--own`:`hl--peer`,n?.disposition===`不采纳`?`hl--dropped`:``,e.id===L.focusNoteId?`is-focus`:``].join(` `)}function q(){let e=f(`#chapter-list`);if(!e)return;let t=new Map;for(let e of L.annotations.filter(e=>e.author_id===i.user.id))t.set(e.chapter_id,(t.get(e.chapter_id)||0)+1);let n=p(L.members).length>1?{draft:`未提交`,done:`已提交`,open:`可对照`}:{draft:`未审`,done:`已审`,open:`可对照`};e.innerHTML=L.chapters.map(e=>{let r=R(e),i=B(e.id),a=t.get(e.id)||0;return`
      <li>
        <button type="button" data-chapter="${e.number}" aria-current="${e.id===L.chapter.id?`page`:`false`}">
          <span class="chapter-number">${r.short.startsWith(`楔子`)?b(r.short.slice(2)):String(e.number).padStart(2,`0`)}</span>
          <span class="chapter-label"><strong>${b(r.name||r.label)}</strong><small>${N(e.han_count)} 字${a?` · ${a} 注`:``}</small></span>
          <i class="st" data-state="${i}" title="${n[i]}" aria-label="${n[i]}"></i>
        </button>
      </li>`}).join(``),e.querySelector(`[aria-current="page"]`)?.scrollIntoView({block:`nearest`})}function J(e=``,{force:t=!1}={}){let n=f(`#manuscript`);if(!n)return;if(!t&&g(n)){L.pendingHighlightPatch=!0;return}L.pendingHighlightPatch=!1;let r=L.annotations.filter(e=>e.chapter_id===L.chapter.id),i=0;for(let t of L.blocks){if(t.type===`divider`)continue;let n=document.getElementById(t.id);if(!n)continue;let a,o=!1;if(e)a=c(t.text,e).replaceAll(`<mark>`,`<mark class="find-hit">`),i+=(a.match(/class="find-hit"/g)||[]).length;else{let e=te(t,r,de);a=e.html,o=e.matchedCount>0}n.innerHTML!==a&&(n.innerHTML=a),n.dataset.noted=String(o)}let a=f(`#find-bar`);a&&(a.hidden=!e,e&&(f(`#find-bar-text`).textContent=`“${e}”`,f(`#find-count`).textContent=i?`${Math.min(L.findIndex+1,i)}/${i}`:`本章无匹配`,f(`#find-prev`).disabled=i<=1,f(`#find-next`).disabled=i<=1))}function pe(){let e=f(`#manuscript`);if(!e)return;L.blocks=s(L.chapter.content);let t=0;e.innerHTML=L.blocks.map(e=>{if(e.type===`divider`)return`<hr id="${e.id}" class="text-divider" />`;let n=e.type===`heading`?`h2`:e.type===`quote`?`blockquote`:`p`;e.type===`paragraph`&&(t+=1);let r=e.type===`paragraph`?` data-block-num="P${t}"`:``;return`<${n} id="${e.id}" class="text-block text-block--${e.type}" data-block-id="${e.id}" data-noted="false"${r}></${n}>`}).join(``),J(L.findQuery,{force:!0})}function me(){let e=R(L.chapter),t=Math.max(1,Math.round((L.chapter.han_count||0)/520));f(`#chapter-kicker`).textContent=e.label,f(`#chapter-title`).textContent=e.name||e.label,f(`#chapter-meta`).textContent=`${N(L.chapter.han_count)} 字 · 约 ${t} 分钟`;let n=L.chapters.findIndex(e=>e.id===L.chapter.id),r=L.chapters[n-1],i=L.chapters[n+1];f(`#chapter-position`).textContent=`${n+1} / ${L.chapters.length}`,f(`#previous-chapter`).disabled=!r,f(`#next-chapter`).disabled=!i,f(`#previous-chapter-name`).textContent=r?R(r).name||R(r).label:`已是第一章`,f(`#next-chapter-name`).textContent=i?R(i).name||R(i).label:`已是最后一章`,document.title=`${ne(L.chapter)} · 《${F}》`,Q.closeComposer(),pe(),Q.renderNotes(),Q.renderSubmissionState(),requestAnimationFrame(oe)}function Y(e){let t=L.chapters.find(t=>t.number===e);t&&(L.chapter=t,L.findQuery=``,L.findIndex=0,r(d.id,i.user.id,t.number),history.replaceState(null,``,u(window.location.href,{bookSlug:d.book?.slug,chapterNumber:t.number})),q(),me(),le(),window.scrollTo({top:0,behavior:`auto`}),f(`.paper-column`)?.scrollTo?.({top:0}),K(`text`))}async function ge(){let[t,n,r]=await Promise.all([a.from(`annotations`).select(`*`).eq(`version_id`,d.id).order(`created_at`),a.from(`chapter_submissions`).select(`*`).eq(`version_id`,d.id),a.from(`annotation_decisions`).select(`*`).eq(`version_id`,d.id)]);if(t.error)return O(`同步失败：${e(t.error)}`,`error`);L.annotations=t.data||[],L.submissions=n.data||[],L.decisions=r.data||[],q(),J(L.findQuery),Q.renderNotes(),Q.renderSubmissionState(),I&&f(`#invite-reader-dialog`)?.open&&_e()}async function X(e,t=null){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{if(t)return t.focus(),t.select(),document.execCommand(`copy`)}catch{}return!1}function _e(){let e=f(`#reader-board-list`);if(!e)return;let t=y({links:L.readerLinks,members:L.members,progressRows:L.readerProgress,shares:L.readerShares,annotations:L.annotations,totalChapters:L.chapters.length}),n=t.filter(e=>!e.revoked).length,r=f(`#reader-board-count`);if(r&&(r.textContent=n?`${n} 人`:``),!t.length){e.innerHTML=`<p class="reader-board__empty">发出第一条试读链接后，这里会实时显示每位朋友读到了第几章。</p>`;return}e.innerHTML=t.map(e=>{let t=e.claimed&&!e.revoked&&e.overallPercent>0,n=e.shared?`<button type="button" class="reader-board__notes" data-view-reader-notes="${b(e.userId||``)}">${e.sharedNoteCount?`已发来 ${e.sharedNoteCount} 条笔记`:`已开放笔记`}</button>`:``,r=e.linkId?`<div class="reader-board__actions">
            <button type="button" data-rotate-link="${b(e.linkId)}" title="朋友换了手机或清过缓存时，换一条新链接并保留原有进度">${e.revoked?`重新启用`:`换新链接`}</button>
            ${e.revoked?``:`<button type="button" class="danger" data-revoke-link="${b(e.linkId)}">停用</button>`}
          </div>`:``;return`
        <article class="reader-row" data-state="${e.stateKey}">
          <div class="reader-row__top">
            <span class="reader-row__who">${w(L.members,e.userId||e.linkId||e.name,e.name)}<strong>${b(e.name)}</strong></span>
            ${e.lastActiveLabel?`<small class="reader-row__time">${b(e.lastActiveLabel)}</small>`:``}
          </div>
          <div class="reader-row__meta">
            <span class="reader-row__status">${b(e.statusLabel)}</span>
            ${n}
          </div>
          ${t?`<i class="reader-row__bar" aria-hidden="true"><b style="width:${e.overallPercent}%"></b></i>`:``}
          ${r}
        </article>`}).join(``)}async function Z(){if(!I)return;let[e,t,n,r]=await Promise.all([a.from(`review_reader_links`).select(`id, display_name, user_id, claimed_at, last_opened_at, revoked_at, created_at`).eq(`version_id`,d.id).order(`created_at`,{ascending:!1}),a.from(`review_members`).select(`user_id, display_name, role`).eq(`version_id`,d.id).order(`created_at`),a.from(`reader_progress`).select(`user_id, chapter_number, ratio, visited_chapters, updated_at`).eq(`version_id`,d.id),a.from(`reader_note_shares`).select(`user_id, shared_at`).eq(`version_id`,d.id)]);e.error||(L.readerLinks=e.data||[]),!t.error&&t.data&&(L.members=t.data),n.error||(L.readerProgress=n.data||[]),r.error||(L.readerShares=r.data||[]),_e()}let ve=ce({state:L,onCloseMenu:G,onNavigateChapter:Y,onPatchHighlights:J}),Q=fe({state:L,session:i,member:o,version:d,bookTitle:F,isChapterSubmitted:re,canCompareChapter:z,onHideSelbar:le,onDataChanged:ge,onSetMobilePane:K,onEnsureNotesVisible:()=>{H.notesOpen||(H.notesOpen=!0,W())},onHoverNote:e=>{document.querySelectorAll(`#manuscript mark.is-hover`).forEach(e=>e.classList.remove(`is-hover`)),e&&document.querySelectorAll(`#manuscript mark[data-note-id="${CSS.escape(e)}"], #manuscript mark[data-note-ids*="${CSS.escape(e)}"]`).forEach(e=>e.classList.add(`is-hover`))},onCopyText:e=>X(e),onReviewStatusChanged:q,onLocateNote:e=>{let t=L.chapters.find(t=>t.id===e.chapter_id);t&&t.id!==L.chapter.id&&Y(t.number),ve.clear(),K(`text`),L.focusNoteId=e.id,J(``,{force:!0}),requestAnimationFrame(()=>{(document.querySelector(`#manuscript mark[data-note-id="${CSS.escape(e.id)}"]`)||document.querySelector(`#manuscript mark[data-note-ids*="${CSS.escape(e.id)}"]`)||document.getElementById(e.block_id))?.scrollIntoView({behavior:`smooth`,block:`center`});let t=document.getElementById(e.block_id);t?.classList.add(`is-target`),setTimeout(()=>t?.classList.remove(`is-target`),1800)}),clearTimeout(L.focusTimer),L.focusTimer=setTimeout(()=>{L.focusNoteId=null,document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}}),ye=he({version:d,bookTitle:F,isEditor:I,onCopyText:e=>X(e),onQuickChapterNote:()=>Q.openChapterNoteComposer()});function be(e){L.focusNoteId=e;let t=L.annotations.find(t=>t.id===e);t&&t.chapter_id!==L.chapter.id&&(L.noteScope=`all`),H.notesOpen||(H.notesOpen=!0,W()),window.matchMedia(`(max-width: 63.99rem)`).matches&&K(`notes`),Q.renderNotes(),J(L.findQuery,{force:!0}),requestAnimationFrame(()=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}),clearTimeout(L.focusTimer),L.focusTimer=setTimeout(()=>{L.focusNoteId=null,document.querySelectorAll(`[data-focus='true']`).forEach(e=>e.removeAttribute(`data-focus`)),document.querySelectorAll(`mark.is-focus`).forEach(e=>e.classList.remove(`is-focus`))},2400)}function xe(){if(document.querySelector(`dialog[open]`))return;let e=f(`#desk-selbar`);if(!e)return;let t=ie(f(`#manuscript`));if(t.state!==`ok`)return ue();if(clearTimeout(L.selectionHideTimer),re(L.chapter.id)){e.dataset.state=`locked`,L.selection=null,_(e,t.rect);return}e.dataset.state=`ok`,L.selection={...t,chapterId:L.chapter.id},_(e,t.rect)}function Se(){return{version:d,chapters:L.chapters.map(({content:e,...t})=>t),annotations:L.annotations,submissions:L.submissions,decisions:L.decisions}}f(`#sign-out`).addEventListener(`click`,()=>a.auth.signOut());function Ce({name:e,token:t,tip:n=`已生成专属链接`}){let r=f(`#invite-link-result`),i=f(`#invite-link-url`),a=f(`#invite-link-who`),o=f(`#invite-link-badge`);if(!r||!i)return``;let s=E(window.location.href,{bookSlug:d.book?.slug||``,token:t});return a&&(a.textContent=`${e} 的试读链接`),o&&(o.textContent=n),i.value=s,r.hidden=!1,s}f(`#invite-reader`)?.addEventListener(`click`,()=>{let e=f(`#invite-reader-message`);e&&(e.textContent=``,e.dataset.kind=``),_e(),v(`invite-reader-dialog`),Z(),requestAnimationFrame(()=>f(`#invite-link-name`)?.focus())}),f(`#refresh-reader-board`)?.addEventListener(`click`,()=>Z()),f(`#copy-invite-link`)?.addEventListener(`click`,async()=>{let e=f(`#invite-link-url`);if(!e?.value)return;let t=await X(e.value,e);O(t?`试读链接已复制，直接发微信即可`:`请长按或按 Ctrl+C 复制链接`,t?`success`:``)}),f(`#create-link-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.currentTarget,r=n.querySelector(`button[type="submit"]`),i=f(`#invite-reader-message`),o=new FormData(n).get(`display_name`)?.toString().trim()||`试读朋友`;r.disabled=!0,r.textContent=`生成中…`,i&&(i.textContent=``,i.dataset.kind=``);let{data:s,error:c}=await a.rpc(`owner_create_reader_link`,{p_version_id:d.id,p_display_name:o});if(r.disabled=!1,r.textContent=`生成链接`,c||!s?.token){i&&(i.textContent=`没能生成链接：${e(c)}`,i.dataset.kind=`error`);return}n.reset(),await X(Ce({name:s.display_name||o,token:s.token}),f(`#invite-link-url`))&&O(`已复制 ${s.display_name||o} 的试读链接`,`success`),await Z()}),f(`#reader-board-list`)?.addEventListener(`click`,async t=>{let n=t.target.closest(`[data-rotate-link]`);if(n){let t=n.dataset.rotateLink;n.disabled=!0;let{data:r,error:i}=await a.rpc(`owner_rotate_reader_link`,{p_link_id:t});if(n.disabled=!1,i||!r?.token){O(`换新链接失败：${e(i)}`,`error`);return}let o=await X(Ce({name:r.display_name,token:r.token,tip:`已换新链接（原进度保留）`}),f(`#invite-link-url`));O(o?`新链接已复制，发给对方即可接着读`:`已生成新链接，请点击复制`,`success`),await Z();return}let r=t.target.closest(`[data-revoke-link]`);if(r){let t=r.dataset.revokeLink;r.disabled=!0;let{error:n}=await a.rpc(`owner_revoke_reader_link`,{p_link_id:t});if(r.disabled=!1,n){O(`停用失败：${e(n)}`,`error`);return}O(`已停用这条试读链接`),await Z();return}let i=t.target.closest(`[data-view-reader-notes]`);if(i){let e=i.dataset.viewReaderNotes,t=L.annotations.find(t=>t.author_id===e);x(`invite-reader-dialog`),L.noteScope=`all`,document.querySelectorAll(`[data-scope]`).forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.scope===`all`))),Q.renderNotes(),t&&be(t.id)}}),f(`#invite-reader-form`)?.addEventListener(`submit`,async t=>{t.preventDefault();let n=t.currentTarget,r=n.querySelector(`button[type="submit"]`),i=f(`#invite-reader-message`),o=new FormData(n),s=o.get(`email`)?.toString().trim().toLowerCase(),c=o.get(`display_name`)?.toString().trim()||`试读读者`;r.disabled=!0,r.textContent=`发送中…`,i&&(i.textContent=``);let{error:l}=await a.rpc(`owner_invite_reader`,{p_version_id:d.id,p_email:s,p_display_name:c});if(l){r.disabled=!1,r.textContent=`发送邮件邀请`,i&&(i.textContent=`邀请失败：${e(l)}`,i.dataset.kind=`error`);return}let u=new URL(window.location.origin+window.location.pathname);u.search=d.book?.slug?`?mode=read&book=${encodeURIComponent(d.book.slug)}`:`?mode=read`;let{error:p}=await a.auth.signInWithOtp({email:s,options:{emailRedirectTo:u.href}});if(r.disabled=!1,r.textContent=`发送邮件邀请`,p){i&&(i.textContent=`已加进试读名单，但邮件没发出去：${e(p)}`,i.dataset.kind=`error`);return}n.reset(),i&&(i.textContent=`试读邮件已发到 ${s}。`,i.dataset.kind=`success`),await Z()}),document.querySelectorAll(`[data-switch-book]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.switchBook;G(),!(!t||t===d.book?.slug)&&(n(`editor`,i.user.id,t),window.location.href=k(window.location.href,{bookSlug:t}))})}),f(`#open-books`)?.addEventListener(`click`,()=>{let e=f(`#book-menu`);if(!e)return;let t=e.hidden;G(),e.hidden=!t,f(`#open-books`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),f(`#toggle-toc`)?.addEventListener(`click`,()=>{H.tocOpen=!H.tocOpen,W()}),f(`#toggle-notes`)?.addEventListener(`click`,()=>{H.notesOpen=!H.notesOpen,W()}),f(`#desk-back-top`)?.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),f(`#export-review`).addEventListener(`click`,()=>{G(),ae({...Se(),memberName:A(o.display_name,o.role)}),O(`批注已导出`,`success`)}),f(`#export-data`).addEventListener(`click`,()=>{G(),U(Se()),O(`备份已下载`,`success`)}),f(`#open-menu`).addEventListener(`click`,()=>{let e=f(`#desk-menu`),t=e.hidden;G(),e.hidden=!t,f(`#open-menu`).setAttribute(`aria-expanded`,String(t)),t&&e.querySelector(`button`)?.focus()}),f(`#open-settings`).addEventListener(`click`,()=>v(`settings-dialog`)),S(f(`#desk-selbar`)),f(`#manuscript`).addEventListener(`mouseover`,e=>{let t=e.target.closest(`mark[data-note-id]`);document.querySelectorAll(`.note-card[data-hover="true"]`).forEach(e=>e.removeAttribute(`data-hover`)),t&&(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean).forEach(e=>{document.querySelector(`.note-card[data-note-id="${CSS.escape(e)}"]`)?.setAttribute(`data-hover`,`true`)})}),f(`#manuscript`).addEventListener(`mouseleave`,()=>{document.querySelectorAll(`.note-card[data-hover="true"]`).forEach(e=>e.removeAttribute(`data-hover`))}),f(`#manuscript`).addEventListener(`click`,e=>{let t=e.target.closest(`mark[data-note-id]`);if(!t||!window.getSelection()?.isCollapsed)return;let n=(t.dataset.noteIds||t.dataset.noteId||``).split(`,`).filter(Boolean);if(!n.length)return;let r=n[0];if(n.length>1){let e=n.join(`,`),t=((L.overlapCursor.get(e)??-1)+1)%n.length;L.overlapCursor.set(e,t),r=n[t]}be(r)}),f(`#previous-chapter`).addEventListener(`click`,()=>Y(L.chapter.number-1)),f(`#next-chapter`).addEventListener(`click`,()=>Y(L.chapter.number+1)),f(`#chapter-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-chapter]`);t&&Y(Number(t.dataset.chapter))}),document.querySelectorAll(`[data-pane]`).forEach(e=>e.addEventListener(`click`,()=>K(e.dataset.pane))),P.on(document,`click`,e=>{!e.target.closest(`.menu`)&&!e.target.closest(`.book-switch`)&&G()}),P.on(document,`keydown`,e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`k`){e.preventDefault(),ve.open();return}if(e.key===`Escape`){G(),ye.isOpen()&&ye.close();return}e.target?.matches?.(`input, textarea, select, [contenteditable]`)||document.querySelector(`dialog[open]`)||(e.altKey&&e.key===`ArrowLeft`?(e.preventDefault(),Y(L.chapter.number-1)):e.altKey&&e.key===`ArrowRight`?(e.preventDefault(),Y(L.chapter.number+1)):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`[`?(H.tocOpen=!H.tocOpen,W()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key===`]`?(H.notesOpen=!H.notesOpen,W()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`d`&&I?(e.preventDefault(),ye.toggle()):!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()===`n`&&L.selection&&(e.preventDefault(),e.stopPropagation(),setTimeout(()=>Q.openSelectionComposer(),0)))}),P.on(document,`selectionchange`,()=>{clearTimeout(L.selectionTimer),L.selectionTimer=setTimeout(xe,90)}),P.on(window,`scroll`,()=>{oe();let e=f(`#desk-selbar`);e&&!e.hidden&&requestAnimationFrame(xe)},{passive:!0}),P.on(window,`resize`,()=>{oe();let e=f(`#desk-selbar`);e&&!e.hidden&&xe()}),ee(),D(),r(d.id,i.user.id,L.chapter.number),history.replaceState(null,``,u(window.location.href,{bookSlug:d.book?.slug,chapterNumber:L.chapter.number})),q(),me(),await Promise.all([ge(),Z()]);let we=f(`#sync-state`),$=()=>{clearTimeout(L.refreshTimer),L.refreshTimer=setTimeout(()=>{ge(),I&&f(`#invite-reader-dialog`)?.open&&Z()},180)};return L.channel=a.channel(`review-version-${d.id}`).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotations`,filter:`version_id=eq.${d.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`chapter_submissions`,filter:`version_id=eq.${d.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`annotation_decisions`,filter:`version_id=eq.${d.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_progress`,filter:`version_id=eq.${d.id}`},$).on(`postgres_changes`,{event:`*`,schema:`public`,table:`reader_note_shares`,filter:`version_id=eq.${d.id}`},$).subscribe(e=>{if(!we)return;let t=e===`SUBSCRIBED`;we.hidden=t,we.dataset.status=t?`connected`:`connecting`,we.querySelector(`span`).textContent=t?`已连接`:`正在重连…`}),P.addCleanup(()=>{clearTimeout(L.selectionTimer),clearTimeout(L.selectionHideTimer),clearTimeout(L.refreshTimer),clearTimeout(L.focusTimer),L.channel&&=(a.removeChannel(L.channel),null)}),{dispose:()=>P.dispose()}}export{Y as mountDesk};