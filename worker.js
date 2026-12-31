const HTML = "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>الذهبي - ذكاء اصطناعي</title>\n<meta name=\"description\" content=\"الذهبي، مساعد ذكاء اصطناعي عربي بيحكي إدلبي خفيف\">\n<style>\n*{box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif}\nbody{margin:0;background:#0a0a0a;color:#fff;height:100dvh;display:flex;flex-direction:column}\nheader{padding:16px;text-align:center;border-bottom:1px solid #2a2a2a}\nheader h1{margin:0;color:#f5c542;font-size:26px}\nheader p{margin:4px 0 0;color:#aaa;font-size:14px}\n#chat{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;max-width:760px;width:100%;margin:0 auto}\n.msg{max-width:85%;padding:11px 15px;border-radius:18px;line-height:1.7;white-space:pre-wrap;word-break:break-word}\n.me{align-self:flex-start;background:#f5c542;color:#000;border-bottom-right-radius:4px}\n.bot{align-self:flex-end;background:#1c1c1c;border:1px solid #333;border-bottom-left-radius:4px}\nform{display:flex;gap:8px;padding:12px;max-width:760px;width:100%;margin:0 auto}\ninput{flex:1;padding:13px;border-radius:14px;border:1px solid #444;background:#111;color:#fff;font-size:16px;outline:none}\ninput:focus{border-color:#f5c542}\nbutton{padding:13px 20px;border:0;border-radius:14px;background:#f5c542;color:#000;font-weight:800;cursor:pointer;font-size:16px}\nbutton:disabled{opacity:.5}\n</style>\n</head>\n<body>\n<header><h1>الذهبي</h1><p>مساعدك الذكي، بيحكي معك عادي</p></header>\n<div id=\"chat\"><div class=\"msg bot\">أهلاً يا براء، كيفك؟ اسألني أي شي وأنا بجاوبك</div></div>\n<form id=\"form\">\n<input id=\"text\" placeholder=\"اكتب رسالتك هون...\" autocomplete=\"off\">\n<button id=\"send\">ابعت</button>\n</form>\n<script>\nconst API = \"/chat\";\nconst chat = document.getElementById('chat');\nconst form = document.getElementById('form');\nconst text = document.getElementById('text');\nconst send = document.getElementById('send');\nconst history = [];\nfunction add(t, who){\n  const d = document.createElement('div');\n  d.className = 'msg ' + who;\n  d.textContent = t;\n  chat.appendChild(d);\n  chat.scrollTop = chat.scrollHeight;\n  return d;\n}\nform.onsubmit = async (e) => {\n  e.preventDefault();\n  const q = text.value.trim();\n  if(!q) return;\n  add(q, 'me');\n  history.push({role:'user', content:q});\n  text.value = '';\n  send.disabled = true;\n  const wait = add('عم فكّر...', 'bot');\n  try{\n    const r = await fetch(API, {\n      method:'POST',\n      headers:{'Content-Type':'application/json'},\n      body: JSON.stringify({messages: history.slice(-10)})\n    });\n    const data = await r.json();\n    const reply = data.reply || 'ما وصلني رد، جرّب مرة تانية';\n    wait.textContent = reply;\n    history.push({role:'assistant', content:reply});\n  }catch(err){\n    wait.textContent = 'صار خطأ بالاتصال، جرّب مرة تانية';\n  }\n  send.disabled = false;\n  text.focus();\n};\n</script>\n</body>\n</html>\n";
const CORS = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS','Access-Control-Allow-Headers':'Content-Type'};
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, {headers: CORS});
    if (request.method === 'GET' && url.pathname === '/google924b2bb4349e5bd9.html') {
      return new Response('google-site-verification: google924b2bb4349e5bd9.html', {headers: {'Content-Type':'text/html; charset=utf-8'}});
    }
    if (request.method === 'GET' && url.pathname === '/sitemap.xml') {
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://golden-ai.bra676625.workers.dev/</loc>\n  </url>\n</urlset>\n';
      return new Response(sitemap, {headers: {'Content-Type':'application/xml; charset=utf-8'}});
    }
    if (request.method === 'GET' && url.pathname === '/robots.txt') {
      const robots = 'User-agent: *\nAllow: /\n\nSitemap: https://golden-ai.bra676625.workers.dev/sitemap.xml\n';
      return new Response(robots, {headers: {'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      return new Response(HTML, {headers: {'Content-Type':'text/html; charset=utf-8'}});
    }
    if (request.method === 'POST' && (url.pathname === '/chat' || url.pathname === '/api/chat')) {
      try {
        const body = await request.json();
        let messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
        if (!messages.length && body.message) messages = [{role:'user', content:String(body.message)}];
        messages = messages.filter(m => m && typeof m.content === 'string').map(m => ({role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content.slice(0,4000)}));
        if (!messages.length) return Response.json({reply:'اكتبلي شي أول'}, {headers: CORS});
        const system = {role:'system', content:'أنت الذهبي، مساعد ذكاء اصطناعي عربي. احكِ باللهجة الإدلبية الخفيفة العادية لا بالفصحى، وباختصار كرفيق إلا إذا احتاج الشرح طولاً. كن مهذباً دائماً ولا تسخر من المستخدم ولا ترد بالمثل إذا استفزك. جاوب على أي سؤال بصدق، وإذا ما بتعرف قول ما بعرف.'};
        const out = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {messages:[system, ...messages], max_tokens: 700});
        const reply = (out && (out.response || out.result)) || 'ما وصلني رد، جرّب مرة تانية';
        return Response.json({reply}, {headers: CORS});
      } catch (e) {
        return Response.json({reply:'صار خطأ عندي: ' + (e && e.message ? e.message : 'غير معروف')}, {status:500, headers: CORS});
      }
    }
    return new Response('Not found', {status:404, headers: CORS});
  }
};
