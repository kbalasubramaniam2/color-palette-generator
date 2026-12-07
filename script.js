// Grab the button element from HTML
const generateBtn = document.getElementById('generateBtn');

// Function to generate a random 6-character hex color code
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  
  for (let i = 0; i < 6; i++) {
    let randomIndex = Math.floor(Math.random() * 16);
    color += letters[randomIndex];
  }
  
  return color;
}

// Function to generate and display new colors for all 5 boxes
function generatePalette() {
  // Color 1
  let color1 = getRandomColor();
  document.getElementById('color1').style.backgroundColor = color1;
  document.getElementById('hex1').textContent = color1;

  // Color 2
  let color2 = getRandomColor();
  document.getElementById('color2').style.backgroundColor = color2;
  document.getElementById('hex2').textContent = color2;

  // Color 3
  let color3 = getRandomColor();
  document.getElementById('color3').style.backgroundColor = color3;
  document.getElementById('hex3').textContent = color3;

  // Color 4
  let color4 = getRandomColor();
  document.getElementById('color4').style.backgroundColor = color4;
  document.getElementById('hex4').textContent = color4;

  // Color 5
  let color5 = getRandomColor();
  document.getElementById('color5').style.backgroundColor = color5;
  document.getElementById('hex5').textContent = color5;
}

// Add click event listener to the button
generateBtn.addEventListener('click', generatePalette);

// Run the function once when the page first loads so it isn't blank
generatePalette();