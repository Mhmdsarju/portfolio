function tick() {
  const now = new Date();

  const time =
    now.toLocaleTimeString("en-US", {
      hour12: false,
      timeZone: "Asia/Kolkata",
    }) + " GMT+5:30";

  const date = now.toLocaleDateString("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const timestamp = document.getElementById("timestamp");
  const ts = document.getElementById("ts");

  if (timestamp) {
    timestamp.textContent = time;
  }

  if (ts) {
    ts.textContent = date;
  }
}

tick();

setInterval(tick, 1000);
