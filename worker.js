// Cloudflare Worker：给 81天阅读计划 做微信读书网关的 CORS 代理
// 部署后在 Worker 的 Settings → Variables 里加一个 Secret：WEREAD_API_KEY = wrk-xxxx
// 然后把 Worker 的 https://xxx.workers.dev 地址填进 App 的「设置 → 微信读书 → 代理地址」。

const GATEWAY = 'https://i.weread.qq.com/api/agent/gateway';

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method === 'GET') {
      return new Response(JSON.stringify({ ok: true, service: '九九阅读 WeRead proxy' }), {
        status: 200, headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
        status: 405, headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    const apiKey = env.WEREAD_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'WEREAD_API_KEY is not set' }), {
        status: 500, headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    const body = await request.text();
    const upstream = await fetch(GATEWAY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body
    });

    const text = await upstream.text();
    return new Response(text, {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': 'application/json;charset=utf-8' }
    });
  }
};
