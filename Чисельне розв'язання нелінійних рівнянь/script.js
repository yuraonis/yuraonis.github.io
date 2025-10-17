// Рівняння f(x) = 1.8x^2 - sin(10x)
function f(x) {
  return 1.8 * x * x - Math.sin(10 * x);
}

// Похідна f'(x) для методу Ньютона
function fPrime(x) {
  return 3.6 * x - 10 * Math.cos(10 * x);
}

// ----- Метод дихотомії -----
function bisectionMethod(a, b, eps) {
  let mid;
  let iterations = 0;
  while ((b - a) / 2 > eps) {
    mid = (a + b) / 2;
    if (f(a) * f(mid) <= 0) {
      b = mid;
    } else {
      a = mid;
    }
    iterations++;
  }
  return { root: (a + b) / 2, iterations };
}

// ----- Метод ітерацій -----
function iterationMethod(x0, eps) {
  // g(x) = sqrt(sin(10x) / 1.8)
  function g(x) {
    return Math.sqrt(Math.abs(Math.sin(10 * x) / 1.8));
  }

  let x1 = g(x0);
  let iterations = 0;

  while (Math.abs(x1 - x0) > eps && iterations < 1000) {
    x0 = x1;
    x1 = g(x0);
    iterations++;
  }

  return { root: x1, iterations };
}

// ----- Метод Ньютона -----
function newtonMethod(x0, eps) {
  let x1 = x0 - f(x0) / fPrime(x0);
  let iterations = 0;

  while (Math.abs(x1 - x0) > eps && iterations < 1000) {
    x0 = x1;
    x1 = x0 - f(x0) / fPrime(x0);
    iterations++;
  }

  return { root: x1, iterations };
}

// --- Відображення результатів ---
document.getElementById('solveButton').addEventListener('click', () => {
  const a = parseFloat(document.getElementById('a').value);
  const b = parseFloat(document.getElementById('b').value);
  const x0 = parseFloat(document.getElementById('x0').value);
  const eps = parseFloat(document.getElementById('eps').value);

  const resultBisection = bisectionMethod(a, b, eps);
  const resultIteration = iterationMethod(x0, eps);
  const resultNewton = newtonMethod(x0, eps);

  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = `
    <b>Результати:</b><br>
    Метод дихотомії: x = ${resultBisection.root.toFixed(6)}, к-ть ітерацій = ${resultBisection.iterations}<br>
    Метод ітерацій: x = ${resultIteration.root.toFixed(6)}, к-ть ітерацій = ${resultIteration.iterations}<br>
    Метод Ньютона: x = ${resultNewton.root.toFixed(6)}, к-ть ітерацій = ${resultNewton.iterations}
  `;

  drawChart(a, b);
});

// --- Побудова графіка функції ---
function drawChart(a, b) {
  const ctx = document.getElementById('chart').getContext('2d');
  const xs = [];
  const ys = [];

  for (let x = a; x <= b; x += 0.01) {
    xs.push(x);
    ys.push(f(x));
  }

  if (window.myChart) {
    window.myChart.destroy();
  }

  window.myChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: xs,
      datasets: [
        {
          label: 'f(x) = 1.8x² - sin(10x)',
          data: ys,
          borderColor: 'blue',
          fill: false,
          tension: 0.1,
        },
      ],
    },
    options: {
      scales: {
        x: {
          title: { display: true, text: 'x' },
        },
        y: {
          title: { display: true, text: 'f(x)' },
        },
      },
    },
  });
}
