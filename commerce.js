// 商业化基础模块：0 成本双模激活码核销 + 极简漏斗埋点 + 可选 Supabase 免费云同步
window.COMMERCE = (() => {
  // 留空即走“0 成本本地校验模式”；填入你的免费 Supabase 项目 URL 和 Anon Key 即可秒切云端防白嫖核销与跨设备同步
  const CONFIG = {
    SUPABASE_URL: "https://onbgqeidkukddvtiaxym.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_o6lE5mr_LPZPIZkNvFfXeQ_XbxDcfrY",
    WECHAT_ID: "blocksxxxx7",
    BUY_URL: "",
    PRICE_NOW: "¥39.9",
    PRICE_ORIG: "¥129"
  };

  function buildHeaders(extra = {}) {
    const h = {
      apikey: CONFIG.SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
      ...extra
    };
    // Legacy JWT anon keys use Authorization Bearer; new sb_publishable_ keys only need apikey
    if (CONFIG.SUPABASE_ANON_KEY.startsWith("eyJ")) {
      h.Authorization = `Bearer ${CONFIG.SUPABASE_ANON_KEY}`;
    }
    return h;
  }

  const ANALYTICS_KEY = "theater_funnel_v1";

  function loadStats() {
    try {
      return JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function track(eventName, detail = "") {
    const stats = loadStats();
    stats[eventName] = (stats[eventName] || 0) + 1;
    stats.lastActive = new Date().toISOString();
    try {
      localStorage.setItem(ANALYTICS_KEY, JSON.stringify(stats));
    } catch (_) {}

    // Optional cloud event logging if Supabase is configured
    if (CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY) {
      fetch(`${CONFIG.SUPABASE_URL}/rest/v1/funnel_events`, {
        method: "POST",
        headers: buildHeaders({ Prefer: "return=minimal" }),
        body: JSON.stringify({ event_name: eventName, detail })
      }).catch(() => {});
    }
  }

  // Deterministic checksum verifier for official 221B-XXXX-XXXX codes (matches 生成激活码.py)
  function verifyLocalCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    const m = /^221B-([A-Z0-9]{4})-([A-Z0-9]{4})$/.exec(code);
    if (!m) return false;
    const body = m[1] + m[2].slice(0, 2);
    const check = m[2].slice(2, 4);
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let sum1 = 7, sum2 = 13;
    for (let i = 0; i < body.length; i++) {
      const v = body.charCodeAt(i);
      sum1 = (sum1 * 31 + v) % alphabet.length;
      sum2 = (sum2 * 17 + v + i * 5) % alphabet.length;
    }
    return check === alphabet[sum1] + alphabet[sum2];
  }

  async function redeemCode(rawCode, accountId = "") {
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) return { ok: false, msg: "请输入兑换码" };

    // Mode 1: Cloud Supabase one-time redemption (if configured)
    if (CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY) {
      try {
        const res = await fetch(`${CONFIG.SUPABASE_URL}/rest/v1/rpc/redeem_activation_code`, {
          method: "POST",
          headers: buildHeaders(),
          body: JSON.stringify({ p_code: code, p_account: accountId || "web_user" })
        });
        const data = await res.json();
        if (res.ok && data === true) {
          try { localStorage.setItem("theater_redeemed_code_v1", code); } catch (_) {}
          track("redeem_ok", code);
          return { ok: true, msg: "云端核销成功！全季通行证已永久激活" };
        }
        return { ok: false, msg: "该兑换码无效或已被使用" };
      } catch (_) {
        return { ok: false, msg: "网络波动，请稍后重试" };
      }
    }

    // Mode 2: Zero-cost offline signed-code verification
    if (verifyLocalCode(code)) {
      try { localStorage.setItem("theater_redeemed_code_v1", code); } catch (_) {}
      track("redeem_ok", code);
      return { ok: true, msg: "激活成功！已解锁全季全部剧集与考场实战" };
    }
    return { ok: false, msg: "兑换码格式不对，请核对后重试或联系客服" };
  }

  function isCloudEnabled() {
    return Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);
  }

  return {
    CONFIG,
    track,
    loadStats,
    redeemCode,
    isCloudEnabled
  };
})();
