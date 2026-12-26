// software.js - PVG logic 0.90V threshold + 620ms cascade
try {
  window.onPowerChange = (v) => {
    const th = 0.90, delay = 620;
    const open = v >= th;
    document.getElementById('metricThreshold').innerHTML = th.toFixed(2)+' <small>V</small>';
    document.getElementById('metricOutput').innerHTML = open ? 'HIGH <small>· active</small>' : 'LOW <small>· idle</small>';
  };
} catch(e){ console.log('software.js error:', e); }
