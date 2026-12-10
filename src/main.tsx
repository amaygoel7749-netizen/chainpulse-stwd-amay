import Chart from 'chart.js/auto';
import * as XLSX from 'xlsx';

declare global {
  interface Window {
    Chart: typeof Chart;
    XLSX: typeof XLSX;
    __chainPulseInit?: () => void;
  }
}

window.Chart = Chart;
window.XLSX = XLSX;

if (typeof window.__chainPulseInit === 'function') {
  window.__chainPulseInit();
} else {
  window.dispatchEvent(new CustomEvent('chainpulse:libs-ready'));
}
