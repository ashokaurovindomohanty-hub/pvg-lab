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
window.setValve = (open) => {
  console.log(open ? 'Valve OPEN' : 'Valve CLOSED');
  document.querySelectorAll('.cell').forEach(c => {
    c.className = open ? 'cell on' : 'cell off';
    c.style.borderColor = open ? '#0f0' : '#444';
  });
};
