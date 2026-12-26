// software.js - PVG logic 0.90V threshold + 620ms cascade
try {
window.onPowerChange = (v) => {
  const th = 0.90, delay = 620;
  const open = v >= th && window.systemOn;
  document.getElementById('metricThreshold').innerHTML = th.toFixed(2)+' <small>V</small>';
  document.getElementById('metricOutput').innerHTML = open ? 'HIGH <small>· valve OPEN</small>' : 'LOW <small>· valve CLOSED</small>';
  if(window.setValve) window.setValve(open);
};
} catch(e){ console.log('software.js error:', e); }
window.systemOn = true;
window.toggleSystem = () => {
  window.systemOn = !window.systemOn;
  const btn = document.getElementById('masterSwitch');
  btn.textContent = window.systemOn ? '● ON' : '○ OFF';
  btn.style.background = window.systemOn ? '#0a0' : '#a00';
if(!window.systemOn) {
  window.onPowerChange(0);
  document.querySelectorAll('.cell').forEach(c => c.className = 'cell off');
}
};
