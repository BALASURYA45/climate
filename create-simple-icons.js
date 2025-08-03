// Simple script to create basic icon files
const fs = require('fs');
const path = require('path');

// Create a simple SVG icon and convert to different sizes
const svgIcon = `
<svg width="192" height="192" xmlns="http://www.w3.org/2000/svg">
  <rect width="192" height="192" fill="#2196F3"/>
  <circle cx="60" cy="60" r="25" fill="#FFD700"/>
  <circle cx="120" cy="100" r="20" fill="white"/>
  <circle cx="135" cy="100" r="25" fill="white"/>
  <circle cx="127" cy="85" r="15" fill="white"/>
  <text x="96" y="150" font-family="Arial" font-size="14" font-weight="bold" fill="white" text-anchor="middle">WEATHER</text>
</svg>`;

// Write SVG file
fs.writeFileSync(path.join(__dirname, 'public', 'weather-icon.svg'), svgIcon);

console.log('Basic SVG icon created! You can use online converters to create PNG files or use the HTML generator.');