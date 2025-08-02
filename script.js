let workStart = null;
let rewardStart = null;
let earnedSeconds = 0;
let rewardInterval;
let workInterval;

function formatTime(secs) {
  const mins = Math.floor(secs / 60);
  const seconds = secs % 60;
  return \`\${String(mins).padStart(2, '0')}:\${String(seconds).padStart(2, '0')}\`;
}

function toggleWorkTimer() {
  const btn = document.getElementById('workBtn');
  if (!workStart) {
    workStart = Date.now();
    btn.textContent = 'Stop Work';
    workInterval = setInterval(updateWorkTime, 1000);
  } else {
    const delta = Date.now() - workStart;
    earnedSeconds += Math.floor(delta / 1000 / 5); // 1 minute per 5 minutes
    workStart = null;
    clearInterval(workInterval);
    updateWorkTime();
    updateRewards();
    btn.textContent = 'Start Work';
  }
}

function toggleRewardTimer() {
  const btn = document.getElementById('rewardBtn');
  if (!rewardStart) {
    if (earnedSeconds <= 0) {
      alert("No earned time left!");
      return;
    }
    rewardStart = Date.now();
    btn.textContent = 'Pause Reward';
    rewardInterval = setInterval(updateRewardTime, 1000);
  } else {
    const delta = Date.now() - rewardStart;
    earnedSeconds -= Math.floor(delta / 1000);
    rewardStart = null;
    clearInterval(rewardInterval);
    updateRewardTime();
    updateRewards();
    btn.textContent = 'Start Reward';
  }
}

function updateWorkTime() {
  if (!workStart) return;
  const delta = Math.floor((Date.now() - workStart) / 1000);
  const hrs = Math.floor(delta / 3600);
  const mins = Math.floor((delta % 3600) / 60);
  const secs = delta % 60;
  document.getElementById('workTimeDisplay').textContent = \`\${hrs}:\${String(mins).padStart(2, '0')}:\${String(secs).padStart(2, '0')}\`;
}

function updateRewardTime() {
  if (!rewardStart) return;
  const delta = Math.floor((Date.now() - rewardStart) / 1000);
  const left = Math.max(0, earnedSeconds - delta);
  document.getElementById('rewardTimeLeft').textContent = formatTime(left);
}

function updateRewards() {
  document.getElementById('earnedMinutes').textContent = Math.floor(earnedSeconds / 60);
  const hours = earnedSeconds / 3600;
  document.getElementById('earnedHours').textContent = hours.toFixed(2);
  document.getElementById('ebayDollars').textContent = (hours).toFixed(2);
  document.getElementById('snackCount').textContent = (hours / 2).toFixed(2);
}

function spendEbay() {
  if (earnedSeconds >= 3600) {
    earnedSeconds -= 3600;
    updateRewards();
  } else {
    alert("Not enough time for $1 eBay.");
  }
}

function spendSnack() {
  if (earnedSeconds >= 7200) {
    earnedSeconds -= 7200;
    updateRewards();
  } else {
    alert("Not enough time for a snack.");
  }
}
