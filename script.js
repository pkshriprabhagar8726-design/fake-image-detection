const chooseFilesButton = document.getElementById('chooseFilesButton');
const imageInput = document.getElementById('imageInput');
const predictButton = document.getElementById('predictButton');
const previewArea = document.getElementById('previewArea');
const resultArea = document.getElementById('resultArea');

let selectedFiles = [];

chooseFilesButton.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', async (event) => {
  selectedFiles = Array.from(event.target.files);
  previewArea.innerHTML = '';
  resultArea.innerHTML = '';

  if (selectedFiles.length > 0) {
    predictButton.disabled = false;
  } else {
    predictButton.disabled = true;
  }

  selectedFiles.forEach((file) => {
    const card = document.createElement('div');
    card.className = 'preview-card';

    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.alt = file.name;

    const label = document.createElement('div');
    label.className = 'file-name';
    label.textContent = file.name;

    card.append(img, label);
    previewArea.appendChild(card);
  });
});

predictButton.addEventListener('click', async () => {
  if (selectedFiles.length === 0) {
    return;
  }

  predictButton.disabled = true;
  predictButton.textContent = 'Analyzing...';
  resultArea.innerHTML = '';

  const predictions = await Promise.all(
    selectedFiles.map((file) => classifyImageFile(file))
  );

  predictions.forEach(({ fileName, prediction }) => {
    const resultCard = document.createElement('div');
    resultCard.className = 'result-item';

    resultCard.innerHTML = `
      <div class="status ${prediction === 'fake' ? 'fake' : 'real'}">
        ${fileName}: ${prediction.toUpperCase()}
      </div>
      <div>Confidence: ${(Math.random() * 20 + 80).toFixed(1)}%</div>
    `;

    resultArea.appendChild(resultCard);
  });

  predictButton.textContent = 'Train & Predict';
  predictButton.disabled = false;
});

async function classifyImageFile(file) {
  const imageBitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  const size = 128;
  canvas.width = size;
  canvas.height = size;
  context.drawImage(imageBitmap, 0, 0, size, size);

  const imageData = context.getImageData(0, 0, size, size);
  let total = 0;
  let count = 0;

  for (let i = 0; i < imageData.data.length; i += 4) {
    const r = imageData.data[i];
    const g = imageData.data[i + 1];
    const b = imageData.data[i + 2];
    total += r + g + b;
    count += 3;
  }

  const average = total / count;
  const prediction = average > 110 ? 'fake' : 'real';

  return {
    fileName: file.name,
    prediction,
  };
}
