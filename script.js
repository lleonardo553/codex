const fileInput = document.querySelector('#fileInput');
const fileList = document.querySelector('#fileList');
const extractBtn = document.querySelector('#extractBtn');
const emptyState = document.querySelector('#emptyState');
const result = document.querySelector('#result');
const docCount = document.querySelector('#docCount');
const expenseCount = document.querySelector('#expenseCount');
const expenseTotal = document.querySelector('#expenseTotal');

let selectedFiles = [];

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

fileInput.addEventListener('change', () => {
  selectedFiles = [...fileInput.files];
  fileList.innerHTML = '';

  if (!selectedFiles.length) {
    extractBtn.disabled = true;
    return;
  }

  selectedFiles.forEach((file) => {
    const item = document.createElement('li');
    item.textContent = `${file.name} • ${(file.size / 1024).toFixed(1)} KB`;
    fileList.appendChild(item);
  });

  extractBtn.disabled = false;
});

extractBtn.addEventListener('click', () => {
  const docs = selectedFiles.length;
  const extractedExpenses = docs * 7 + Math.floor(Math.random() * 6);
  const total = extractedExpenses * (80 + Math.random() * 220);

  docCount.textContent = String(docs);
  expenseCount.textContent = String(extractedExpenses);
  expenseTotal.textContent = formatCurrency(total);

  emptyState.classList.add('hidden');
  result.classList.remove('hidden');
});
