const scanBtn = document.getElementById('scanBtn');
const scannerBox = document.getElementById('scannerBox');
const scanSound = document.getElementById('scanSound');
const memeVideo = document.getElementById('memeVideo');
const futureText = document.getElementById('futureText');

scanBtn.addEventListener('click', () => {
  scanBtn.disabled = true;
  scannerBox.classList.add('scanning');
  scanSound.play();

  // Simulate scanning delay
  setTimeout(() => {
    scannerBox.classList.remove('scanning');
    memeVideo.classList.add('show');
    memeVideo.play();
    scanBtn.style.display = 'none';
    futureText.classList.remove('hidden');
  }, 4000); // Scan duration 4 seconds
});
