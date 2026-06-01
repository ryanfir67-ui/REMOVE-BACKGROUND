const upload = document.getElementById('upload');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const sizeGrid = document.getElementById('sizeGrid');
const colors = document.querySelectorAll('.color');
const customColor = document.getElementById('customColor');
const zoom = document.getElementById('zoom');
const quality = document.getElementById('quality');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const infoText = document.getElementById('infoText');

const sizes = {
  '2x3': { w: 2, h: 3 },
  '3x4': { w: 3, h: 4 },
  '4x6': { w: 4, h: 6 },
  '6x8': { w: 6, h: 8 },
};

let currentSize = '2x3';
let bgColor = '#d71920';
let subjectImage = null;
let fileName = 'pas-foto';

function cmToPx(cm, dpi){ return Math.round((cm / 2.54) * dpi); }

async function removeBackground(file){
  infoText.textContent = 'Menghapus background...';
  if (!window.imglyRemoveBackground) throw new Error('Library penghapus background gagal dimuat. Pastikan internet aktif.');
  const blob = await window.imglyRemoveBackground(file);
  return await createImageBitmap(blob);
}

function draw(){
  const dpi = Number(quality.value);
  const s = sizes[currentSize];
  canvas.width = cmToPx(s.w, dpi);
  canvas.height = cmToPx(s.h, dpi);

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!subjectImage) {
    ctx.fillStyle = 'rgba(255,255,255,.7)';
    ctx.font = `${Math.max(18, canvas.width/12)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('Upload foto', canvas.width/2, canvas.height/2);
    return;
  }

  const scale = Math.max(canvas.width / subjectImage.width, canvas.height / subjectImage.height) * Number(zoom.value);
  const w = subjectImage.width * scale;
  const h = subjectImage.height * scale;
  const x = (canvas.width - w) / 2;
  const y = canvas.height - h + canvas.height * 0.04;
  ctx.drawImage(subjectImage, x, y, w, h);

  infoText.textContent = `${currentSize} cm • ${canvas.width}x${canvas.height}px`;
}

upload.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  fileName = file.name.replace(/\.[^/.]+$/, '') || 'pas-foto';
  downloadBtn.disabled = true;
  try {
    subjectImage = await removeBackground(file);
    downloadBtn.disabled = false;
    draw();
  } catch (err) {
    alert(err.message || 'Gagal memproses foto.');
    infoText.textContent = 'Gagal memproses';
  }
});

sizeGrid.addEventListener('click', (e) => {
  if (!e.target.dataset.size) return;
  currentSize = e.target.dataset.size;
  sizeGrid.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.size === currentSize));
  draw();
});

colors.forEach(btn => btn.addEventListener('click', () => {
  bgColor = btn.dataset.color;
  customColor.value = bgColor;
  colors.forEach(b => b.classList.toggle('active', b === btn));
  draw();
}));

customColor.addEventListener('input', () => {
  bgColor = customColor.value;
  colors.forEach(b => b.classList.remove('active'));
  draw();
});

zoom.addEventListener('input', draw);
quality.addEventListener('change', draw);

resetBtn.addEventListener('click', () => {
  upload.value = '';
  subjectImage = null;
  zoom.value = 1;
  currentSize = '2x3';
  bgColor = '#d71920';
  quality.value = '300';
  downloadBtn.disabled = true;
  sizeGrid.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.size === currentSize));
  colors.forEach((b, i) => b.classList.toggle('active', i === 0));
  customColor.value = bgColor;
  infoText.textContent = 'Belum ada foto';
  draw();
});

downloadBtn.addEventListener('click', () => {
  draw();
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `${fileName}-${currentSize}.png`;
  a.click();
});

draw();
