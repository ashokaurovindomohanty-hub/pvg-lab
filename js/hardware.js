// hardware.js - Virtual hardware (ESP32 / relays)
try {
  window.hardware = {
    cells: [1,2,3],
    setCell: (n, state) => {
      const el = document.getElementById('cell'+n);
      if(el) el.className = 'cell ' + state;
    }
  };
} catch(e){ console.log('hardware.js error:', e); }
