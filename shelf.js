/* =========================================================
   모두의 책장 — 방문자가 만든 '내 동화책'을 함께 꽂고 보는 곳
   Firebase(Cloud Firestore)에 저장해요. 아래 두 값만 채우면 켜져요.
   (apiKey 는 웹사이트에 공개로 들어가는 값이라 괜찮아요. 데이터는 Firestore 규칙이 지켜요.)
   ========================================================= */
window.ModuShelf = (() => {
  const CONFIG = {
    apiKey: 'AIzaSyDbNq3uABtCDxapMK1MDj5YTCepVI1-Gfc',
    projectId: 'webdesgin-f501a',
  };

  const on = !!(CONFIG.apiKey && CONFIG.projectId);
  const base = () => `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(CONFIG.projectId)}/databases/(default)/documents`;
  const key = () => `key=${encodeURIComponent(CONFIG.apiKey)}`;

  /* 책장에 올라가면 안 되는 말 (띄어쓰기·기호를 빼고 비교해요) */
  const BAD = ['씨발', '시발', '씨바', 'ㅅㅂ', 'ㅆㅂ', '병신', '븅신', 'ㅂㅅ', '좆', '존나', '졸라', '지랄', 'ㅈㄹ',
    '개새', '썅', '니미', '느금', '엠창', '닥쳐', '꺼져', '섹스', 'fuck', 'shit', 'bitch', 'sex'];
  const norm = s => String(s || '').toLowerCase().replace(/[\s.,_~!?@#$%^&*()+=\-[\]{}|\\:;"'<>/·ㆍ]/g, '');
  const clean = s => { const n = norm(s); return !BAD.some(w => n.includes(w)); };

  const STORIES = ['hansel', 'jack', 'pigs'];
  const COLOR = /^#[0-9a-fA-F]{6}$/;
  const COVER = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;   /* 앞표지 작은 그림 */
  const valid = b => !!b && typeof b.title === 'string' && b.title.length > 0 && b.title.length <= 16
    && typeof b.author === 'string' && b.author.length <= 10
    && COLOR.test(b.color || '') && STORIES.includes(b.story) && clean(b.title) && clean(b.author)
    && (!b.drawing || (typeof b.drawing === 'string' && b.drawing.length <= 60000))
    && (!b.cover || (typeof b.cover === 'string' && b.cover.length <= 120000 && COVER.test(b.cover)));

  function fromDoc(doc) {
    const f = doc.fields || {};
    const v = k => f[k] ? (f[k].stringValue ?? f[k].timestampValue ?? '') : '';
    return { id: String(doc.name || '').split('/').pop(), title: v('title'), author: v('author'),
      color: v('color'), story: v('story'), path: v('path') || '{}', drawing: v('drawing'), cover: v('cover'), created: v('created') };
  }

  /* 최근에 꽂힌 책부터 n권 */
  async function list(n = 60) {
    if (!on) return [];
    const r = await fetch(`${base()}/books?pageSize=${n}&orderBy=${encodeURIComponent('created desc')}&${key()}`);
    if (!r.ok) throw new Error('shelf list ' + r.status);
    const j = await r.json();
    return (j.documents || []).map(fromDoc).filter(valid);
  }

  /* 책 한 권 */
  async function get(id) {
    if (!on || !id) return null;
    const r = await fetch(`${base()}/books/${encodeURIComponent(id)}?${key()}`);
    if (!r.ok) return null;
    const b = fromDoc(await r.json());
    return valid(b) ? b : null;
  }

  /* 책 꽂기 */
  async function add(b) {
    if (!on) throw new Error('shelf off');
    const s = x => ({ stringValue: String(x) });
    const body = { fields: { title: s(b.title), author: s(b.author || ''), color: s(b.color), story: s(b.story),
      path: s(b.path || '{}'), created: { timestampValue: new Date().toISOString() } } };
    if (b.drawing) body.fields.drawing = s(b.drawing);   /* 표지에 그린 그림 (없으면 안 보내요) */
    if (b.cover && COVER.test(b.cover)) body.fields.cover = s(b.cover);   /* 꾸민 앞표지 작은 그림 */
    const r = await fetch(`${base()}/books?${key()}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error('shelf add ' + r.status);
    return fromDoc(await r.json());
  }

  return { on, list, get, add, clean, valid };
})();
