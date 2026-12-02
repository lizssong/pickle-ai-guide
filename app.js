(function () {
  const D = window.PICKLE;
  if (!D) return;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = (d) => d.replaceAll('-', '.');

  // stats
  $('#statCases').textContent = D.cases.length;
  $('#statIdeas').textContent = D.ideas.length;
  document.querySelectorAll('[data-idea-total]').forEach((el) => { el.textContent = D.ideas.length; });
  $('#statUpdated').textContent = fmtDate(D.updated);
  $('#footUpdated').textContent = fmtDate(D.updated);
  if (D.ideaAppsChecked && $('#appsChecked')) $('#appsChecked').textContent = fmtDate(D.ideaAppsChecked);

  // phone shot with numbered red boxes
  const shot = (img, alt, boxes = []) => {
    const marks = boxes.map((b, i) =>
      `<span class="box" style="left:${b.l}%;top:${b.t}%;width:${b.w}%;height:${b.h}%">${boxes.length > 1 ? `<i>${i + 1}</i>` : ''}</span>`).join('');
    return `<div class="shot"><img src="images/${esc(img)}" alt="${esc(alt)}" loading="lazy" width="390" height="844">${marks}</div>`;
  };

  // prep
  $('#prepList').innerHTML = D.prep.map((p) => `
    <div class="prep-card">
      <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
      ${shot(p.img, p.alt, p.boxes)}
    </div>`).join('');

  // steps
  $('#stepList').innerHTML = D.steps.map((s) => `
    <li>
      <span class="num">${s.n}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      ${shot(s.img, s.alt, s.boxes)}
    </li>`).join('');

  // rank
  const cats = [...D.categories].sort((a, b) => a.rank - b.rank);
  $('#rankChips').innerHTML = cats.map((c) => `<a href="#r-${c.id}"><b>${c.rank}</b>${esc(c.title)}</a>`).join('');
  const caseItem = (c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a>${c.status === 'check' ? '<span class="flag">확인 필요</span>' : ''}<span class="who">@${esc(c.author)}</span></li>`;
  $('#rankList').innerHTML = cats.map((c) => {
    const list = D.cases.filter((x) => x.cat === c.id);
    const first = list.slice(0, 8), rest = list.slice(8);
    return `
    <article class="rank" id="r-${c.id}">
      <div>
        <div class="rank-head"><span class="rank-no">${c.rank}</span><h3>${esc(c.title)}<small>${esc(c.sub)}</small></h3></div>
        <p class="why">${esc(c.why)}</p>
        <span class="label">이렇게 말해 보세요</span>
        <ul class="asks">${c.asks.map((a) => `<li class="ask"><span>${esc(a)}</span><button class="copy" data-copy="${esc(a)}">복사</button></li>`).join('')}</ul>
        <span class="label">스레드 실사용 사례 ${list.length}개</span>
        <ul class="cases">${first.map(caseItem).join('')}</ul>
        ${rest.length ? `<ul class="cases" hidden>${rest.map(caseItem).join('')}</ul><button class="more" data-more>사례 ${rest.length}개 더 보기</button>` : ''}
        <p class="note"><b>주의</b> ${esc(c.caution)}</p>
      </div>
      <figure>${shot(c.screen.img, c.screen.alt, c.screen.boxes)}<figcaption>${esc(c.screen.cap)}<br>출처: 피클 공식 도움말 예시 화면</figcaption></figure>
    </article>`;
  }).join('');

  // ideas
  let group = '전체';
  let limit = 12;
  const groups = ['전체', ...D.ideaOrder];
  const orderIdx = (g) => { const i = D.ideaOrder.indexOf(g); return i < 0 ? 99 : i; };
  const ideasSorted = [...D.ideas].sort((a, b) => orderIdx(a.group) - orderIdx(b.group) || a.no - b.no);
  $('#ideaChips').innerHTML = groups.map((g) => `<button type="button" data-g="${esc(g)}" aria-pressed="${g === group}">${esc(g.replace('네이버 ', ''))}</button>`).join('');
  // apps that pair well with each idea group
  const appChips = (r) => (r.apps || []).map((a) => `<span class="app">${esc(a)}</span>`).join('') +
    (r.login || []).map((a) => `<span class="app login">${esc(a)}</span>`).join('');
  const renderApps = (gs) => {
    const box = $('#ideaApps'); if (!box) return;
    const A = D.ideaApps || {};
    const shown = gs.filter((g) => A[g]);
    box.hidden = !shown.length;
    $('#ideaAppList').innerHTML = shown.map((g) => `
      <div class="app-group">
        <h4>${esc(g)}</h4>
        ${A[g].map((r) => `<div class="app-row"><span class="use">${esc(r.use)}</span><div class="app-chips">${appChips(r)}</div></div>`).join('')}
      </div>`).join('');
  };
  const renderIdeas = () => {
    const q = $('#ideaSearch').value.trim().toLowerCase();
    const list = ideasSorted.filter((i) => (group === '전체' || i.group === group) &&
      (!q || `${i.title} ${i.ask} ${i.tip} ${i.group}`.toLowerCase().includes(q)));
    $('#ideaCount').textContent = `${list.length}개 요청문`;
    const shown = list.slice(0, limit);
    $('#ideaMore').hidden = list.length <= limit;
    $('#ideaMore').textContent = `요청문 ${Math.min(12, list.length - limit)}개 더 보기 (남은 ${list.length - limit}개)`;
    $('#ideaList').innerHTML = shown.map((i) => `
      <div class="idea${i.long ? ' long' : ''}">
        <span class="g">${esc(i.group)} · ${i.no}번${i.by ? ' · ' + esc(i.by) : ''}</span>
        <h4>${esc(i.title)}</h4>
        <p class="q">${i.long ? esc(i.ask) : '“' + esc(i.ask) + '”'}</p>
        <p class="t">${esc(i.tip)}</p>
        <div class="row"><a href="${esc(i.url)}" target="_blank" rel="noopener">${i.by ? '참고한 도움말' : '원문'}</a><button class="copy" data-copy="${esc(i.ask)}">${i.long ? '전체 복사' : '복사'}</button></div>
      </div>`).join('') || '<p>찾는 요청문이 없어요. 다른 말로 검색해 보세요.</p>';
    renderApps(group === '전체' ? D.ideaOrder.filter((g) => list.some((i) => i.group === g)) : [group]);
  };
  $('#ideaSearch').addEventListener('input', () => { limit = 12; renderIdeas(); });
  $('#ideaMore').addEventListener('click', () => { limit += 12; renderIdeas(); });
  $('#ideaChips').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-g]'); if (!b) return;
    group = b.dataset.g; limit = 12;
    document.querySelectorAll('#ideaChips button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    renderIdeas();
  });
  renderIdeas();

  // warnings
  $('#warnList').innerHTML = D.cases.filter((c) => c.status === 'check').map((c) => `
    <li><b>${esc(c.title)}</b><span>${esc(c.note)}</span> <a href="${esc(c.url)}" target="_blank" rel="noopener">@${esc(c.author)} 원문</a></li>`).join('');

  // copy + more
  const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1600); };
  document.addEventListener('click', async (e) => {
    const c = e.target.closest('[data-copy]');
    if (c) {
      try { await navigator.clipboard.writeText(c.dataset.copy); }
      catch { const ta = document.createElement('textarea'); ta.value = c.dataset.copy; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
      toast('요청문을 복사했어요. 피클 채팅에 붙여 넣어 보세요.');
      return;
    }
    const m = e.target.closest('[data-more]');
    if (m) { const ul = m.previousElementSibling; const open = ul.hidden; ul.hidden = !open; m.textContent = open ? '접기' : `사례 ${ul.children.length}개 더 보기`; }
  });
})();
