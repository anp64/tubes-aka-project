function shuffleManual(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function urutkanManual(arr) {
  const copy = [...arr];
  for (let i = 1; i < copy.length; i++) {
    const temp = copy[i];
    let j = i - 1;
    while (j >= 0 && copy[j].businessUnit.toLowerCase() > temp.businessUnit.toLowerCase()) {
      copy[j + 1] = copy[j];
      j--;
    }
    copy[j + 1] = temp;
  }
  return copy;
}

function buildTestData(size, scenario) {
  let result = [];
  while (result.length < size) {
    for (let i = 0; i < RAW_EMPLOYEE_DATA.length && result.length < size; i++) {
      result.push({ ...RAW_EMPLOYEE_DATA[i] });
    }
  }

  if (scenario === 'best') {
    return urutkanManual(result);
  } else if (scenario === 'worst') {
    const sorted = urutkanManual(result);
    if (sorted.length > 2) {
      const temp = sorted[0];
      sorted[0] = sorted[sorted.length - 1];
      sorted[sorted.length - 1] = temp;
    }
    return sorted;
  } else {
    return shuffleManual(result);
  }
}

const sortContext = new SortContext();

const algoSelect = document.getElementById('algoSelect');
const caseSelect = document.getElementById('caseSelect');
const sizeSelect = document.getElementById('sizeSelect');
const runBtn = document.getElementById('runBtn');
const benchmarkAllBtn = document.getElementById('benchmarkAllBtn');
const resAlgo = document.getElementById('resAlgo');
const resTime = document.getElementById('resTime');
const resComp = document.getElementById('resComp');
const tableBody = document.getElementById('tableBody');

function renderTable(data) {
  tableBody.innerHTML = '';
  const preview = data.slice(0, 10);
  preview.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.businessUnit}</td>
      <td>${item.title}</td>
      <td>${item.supervisor}</td>
    `;
    tableBody.appendChild(tr);
  });
}

runBtn. addEventListener("click", () => {
  const algoKey = algoSelect.value;
  const scenario = caseSelect.value;
  const size =  parseInt(sizeSelect.value, 10);

  try {
    const testData = buildTestData(size, scenario);
    const result = sortContext.execute(algoKey, testData);

    resAlgo.textContent = result.algorithm;
    resTime.textContent = result.timeMs.toFixed(4);
    resComp.textContent = result.comparisons.toLocaleString("id-ID");

    renderTable(result.sortedData);
  } catch (e) {
    resAlgo.textContent = "gagal";
    resTime.textContent = "-";
    resComp.textContent = "-";
    console.error("error saat sorting:", e);
    alert (
      "pengurutan gagal: " + e.message + ".coba ukuran lebih kecil atau skenario average."
    );
  }
});

let chartInstance = null;

function renderChart(labels, datasets) {
  if (typeof Chart === 'undefined') {
    alert("Chart.js belum termuat. Pastikan koneksi internet aktif atau cek Console.");
    return;
  }

  const canvas = document.getElementById('chartCanvas');
  const ctx = canvas.getContext('2d');

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: { position: 'top' },
        title: {
          display: true,
          text: 'Perbandingan Waktu Eksekusi Algoritma'
        }
      },
      scales: {
        x: { title: { display: true, text: 'Ukuran Data (n)' } },
        y: {
          title: { display: true, text: 'Waktu (ms)' },
          beginAtZero: true
        }
      }
    }
  });
}

benchmarkAllBtn.addEventListener('click', () => {
  const sizes = [100, 200, 400, 600, 800, 1000];
  const scenario = caseSelect.value;
  const shellTimes = [];
  const quickTimes = [];

  sizes.forEach((size) => {
    const data = buildTestData(size, scenario);

    try {
      const resShell = sortContext.execute('shell', data);
      shellTimes.push(resShell.timeMs);
    } catch (e) {
      console.error("Shell Sort error di n=" + size, e);
      shellTimes.push(null);
    }

    if ((scenario === "best" || scenario === "worst") && size > 10000) {
      console.warn(
        `Quick sort dilewati di n=${size} skenario ${scenario} (0(n^2))`
      );
      quickTimes.push(null);
    } else {
      try {
        const resQuick = sortContext.execute("quick", data);
        quickTimes.push(resQuick.timeMs);
      } catch (e) {
        console.warn(
          "Quick Sort gagal di n=" + size + " (kemungkinan stack overflow):",
          e.message
        );
        quickTimes.push(null);
      }
    }
  });


  const labels = sizes.map((s) => s.toLocaleString('id-ID'));

  renderChart(labels, [
    {
      label: `Shell Sort (${scenario})`,
      data: shellTimes,
      borderColor: '#4CAF50',
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      tension: 0.2,
      fill: false
    },
    {
      label: `Quick Sort (${scenario})`,
      data: quickTimes,
      borderColor: '#2196F3',
      backgroundColor: 'rgba(33, 150, 243, 0.1)',
      tension: 0.2,
      fill: false,
      spanGaps: true
    }
  ]);
});