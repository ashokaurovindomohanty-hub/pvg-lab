// power.js - Power Source (0-1.5V slider)
try {
  window.powerVoltage = 1.35;
  window.setPower = (v) => {
    window.powerVoltage = parseFloat(v);
    document.getElementById('voltDisplay').innerText = v + ' V';
    if(window.onPowerChange) window.onPowerChange(window.powerVoltage);
  };
} catch(e){ console.log('power.js error:', e); }
