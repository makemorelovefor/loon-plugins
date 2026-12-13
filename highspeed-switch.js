// 高速开关
// Generic 按钮：$argument 为 "telegram" | "ai" | "both"，点击切换
// Cron 定时：$argument 为 {tg, ai} 对象，按插件设置里的选择应用（日常/高速）
(function () {
  var groups = {
    telegram: { group: "Telegram", daily: "（HK·JP·SG·KR）" },
    ai: { group: "AI", daily: "（JP·SG·TW·US）" }
  };
  function apply(t, target) {
    var current = $config.getSelectedPolicy(t.group);
    if (current === target) return null;
    var ok = $config.setSelectPolicy(t.group, target);
    return t.group + "：" + (ok ? current + " → " + target : "切换失败（组名不存在？）");
  }
  var lines = [];
  if ($argument && typeof $argument === "object") {
    // Cron 模式：按插件参数应用，只在不一致时切换并通知
    ["telegram", "ai"].forEach(function (k) {
      var mode = k === "telegram" ? $argument.tg : $argument.ai;
      if (!mode) return;
      var target = mode === "高速" ? "高速" : groups[k].daily;
      var line = apply(groups[k], target);
      if (line) lines.push(line);
    });
    if (lines.length) $notification.post("高速开关", "", lines.join("\n"));
  } else {
    // Generic 按钮模式：切换
    var mode = typeof $argument === "string" ? $argument : "both";
    ["telegram", "ai"].forEach(function (k) {
      if (mode !== k && mode !== "both") return;
      var current = $config.getSelectedPolicy(groups[k].group);
      var target = current === "高速" ? groups[k].daily : "高速";
      var line = apply(groups[k], target);
      lines.push(line || groups[k].group + "：已是 " + target);
    });
    $notification.post("高速开关", "", lines.join("\n"));
  }
  $done();
})();
