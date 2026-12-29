// Cloudflare Worker: giữ API key và chuyển câu hỏi tới Gemini.
// Biến cần đặt: GEMINI_API_KEY (Secret), ALLOWED_ORIGIN, MODEL (tuỳ chọn).
export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    };
    const reply = (body, status = 200) => Response.json(body, { status, headers: cors });
    if (request.headers.get('Origin') !== env.ALLOWED_ORIGIN) return reply({ error: 'Nguồn không được phép' }, 403);
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.method !== 'POST') return reply({ error: 'Chỉ nhận POST' }, 405);

    let body;
    try { body = await request.json(); } catch { return reply({ error: 'Dữ liệu không hợp lệ' }, 400); }
    const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-9).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0, 6000)
    }));
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (!messages.length) return reply({ error: 'Thiếu câu hỏi' }, 400);

    const system = 'Bạn là trợ giảng Đại số giao hoán, giúp người đọc hiểu bài viết dưới đây. ' +
      'Trả lời bằng ngôn ngữ của người hỏi, ngắn gọn và chính xác. Nếu dùng kiến thức ngoài bài, hãy nói rõ. ' +
      'Nếu không chắc hoặc thấy bài có chỗ sai, hãy nói thẳng. ' +
      'Viết văn bản thuần, không dùng Markdown; công thức viết bằng LaTeX trong $...$ hoặc $$...$$.\n\n' +
      'Tiêu đề: ' + String(body.title || '').slice(0, 300) +
      '\n<bai_viet>\n' + String(body.article || '').slice(0, 60000) + '\n</bai_viet>';

    const model = env.MODEL || 'gemini-3.5-flash-lite';
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
        generationConfig: { maxOutputTokens: 4000 }
      })
    });
    if (!res.ok) {
      console.log(res.status, await res.text());
      return reply({ error: res.status === 429 ? 'Đã hết lượt miễn phí, thử lại sau' : 'Dịch vụ AI đang lỗi (' + res.status + ')' }, 502);
    }
    const data = await res.json();
    const answer = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
    return reply({ answer: answer || 'Mình chưa trả lời được, bạn thử hỏi cách khác.' });
  }
};
