// 高速开关：切换 Telegram / AI 策略组到「高速」或切回日常组
// $argument: "telegram" | "ai" | "both"
(function () {
  var mode = typeof $argument === "string" ? $argument : "both";
  var targets = [];
  if (mode === "telegram" || mode === "both") {
    targets.push({ group: "Telegram", daily: "（HK·JP·SG·KR）" });
  }
  if (mode === "ai" || mode === "both") {
    targets.push({ group: "AI", daily: "（JP·SG·TW·US）" });
  }
  var lines = [];
  targets.forEach(function (t) {
    var current = $config.getSelectedPolicy(t.group);
    var next = current === "高速" ? t.daily : "高速";
    var ok = $config.setSelectPolicy(t.group, next);
    lines.push(t.group + "：" + (ok ? current + " → " + next : "切换失败（组名不存在？）"));
  });
  $notification.post("高速开关", "", lines.join("\n"));
  $done();
})();
