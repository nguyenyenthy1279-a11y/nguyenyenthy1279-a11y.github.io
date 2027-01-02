/* BẢN WEB ĐỘC LẬP (GitHub Pages): nối AI bằng khóa API do chính người dùng nhập.
   Khóa chỉ nằm trong trình duyệt của người đó và chỉ gửi tới Google hoặc Anthropic.
   KHÔNG BAO GIỜ ghi khóa thật vào tệp này: kho GitHub là công khai. */
if (!window.claude) {
  const K = 'ee-ai-key', G = 'https://generativelanguage.googleapis.com/v1beta/';
  let mem = '', model = 'gemini-3.8-flash';
  const key = () => { try { return localStorage.getItem(K) || mem; } catch { return mem; } };
  const setKey = v => { mem = v; try { v ? localStorage.setItem(K, v) : localStorage.removeItem(K); } catch {} label(); };
  const dlg = document.createElement('dialog');
  dlg.id = 'ai-key'; dlg.setAttribute('aria-labelledby', 'ai-key-t');
  dlg.innerHTML = `<form method="dialog" class="stack"><h2 id="ai-key-t">Bật AI bằng khóa của bạn</h2>
<p>Sửa câu, trò chuyện và soạn bài cần một khóa AI. Bài học, nghe mẫu và ghi âm vẫn dùng được khi chưa có khóa.</p>
<ol style="padding-left:20px"><li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>, đăng nhập Google.</li><li>Tạo khóa API rồi chép lại.</li><li>Dán vào ô dưới và bấm Lưu.</li></ol>
<input id="ai-key-i" type="password" autocomplete="off" placeholder="Dán khóa Gemini hoặc khóa Claude" aria-label="Khóa AI">
<p class="sm mute">Khóa chỉ lưu trên trình duyệt này. Đừng nhập trên máy dùng chung, đừng gửi khóa cho ai. Câu bạn nhập sẽ gửi tới Google hoặc Anthropic để xử lý, nên tránh ghi thông tin riêng tư.</p>
<div class="row"><button class="pri" value="ok">Lưu</button><button value="no">Để sau</button><button class="ghost" value="del">Xóa khóa</button></div></form>`;
  document.body.append(dlg);
  const ask = () => new Promise(r => {
    const i = dlg.querySelector('input'); i.value = ''; dlg.returnValue = 'no'; dlg.showModal();
    dlg.addEventListener('close', () => { const v = i.value.trim(); i.value = ''; if (dlg.returnValue === 'del') setKey(''); if (dlg.returnValue === 'ok' && v) setKey(v); r(key()); }, { once: true });
  });
  const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'ai-key-b'; btn.onclick = ask;
  const label = () => btn.textContent = key() ? 'Khóa AI' : 'Bật AI';
  label(); document.querySelector('#top .wrap').append(btn);

  const post = async (url, headers, body) => {
    let r; try { r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }); } catch { throw { code: 'offline' }; }
    const j = await r.json().catch(() => ({})); if (r.ok) return j;
    const m = JSON.stringify(j.error || '');
    if (r.status === 429) throw { code: 'rate_limited' };
    if ([401, 403].includes(r.status) || /api.?key/i.test(m)) throw { code: 'badkey' };
    if (/credit|billing/i.test(m)) throw { code: 'billing' };
    throw { code: r.status === 404 ? 'nomodel' : 'bad' };
  };
  async function gemini(msgs, k) {
    const body = { contents: msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })), generationConfig: { responseMimeType: 'application/json' } };
    const call = () => post(G + 'models/' + model + ':generateContent', { 'x-goog-api-key': k }, body);
    let j; try { j = await call(); } catch (e) {
      if (e.code !== 'nomodel') throw e; /* mô hình đã đổi tên: hỏi danh sách và lấy bản Flash mới nhất */
      const l = await (await fetch(G + 'models?pageSize=200', { headers: { 'x-goog-api-key': k } })).json();
      const n = (l.models || []).filter(x => (x.supportedGenerationMethods || []).includes('generateContent')).map(x => x.name.replace('models/', '')).filter(x => /^gemini-[\d.]+-flash$/.test(x)).sort((a, b) => parseFloat(b.slice(7)) - parseFloat(a.slice(7)))[0];
      if (!n) throw e; model = n; j = await call();
    }
    return (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
  }
  async function claudeAI(msgs, k) {
    const j = await post('https://api.anthropic.com/v1/messages', { 'x-api-key': k, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, { model: 'claude-sonnet-5-6', max_tokens: 8000, messages: msgs });
    return (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  }
  const sample = { async json(input) {
    const k = key() || await ask(); if (!k) throw { code: 'nokey' };
    const msgs = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
    const t = await (k.startsWith('sk-ant-') ? claudeAI : gemini)(msgs, k), a = t.indexOf('{'), b = t.lastIndexOf('}');
    try { return JSON.parse(t.slice(a, b + 1)); } catch { throw { code: 'bad' }; }
  } };
  window.EEWEB = true;
  window.claude = { use: async n => n === 'sample' ? sample : null };
}
