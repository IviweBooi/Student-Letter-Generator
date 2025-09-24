const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');
const { promisify } = require('util');
const stream = require('stream');

const pipeline = promisify(stream.pipeline);

const libs = [
  {
    url: 'https://unpkg.com/pizzip@3.1.4/dist/pizzip.min.js',
    filename: 'pizzip.min.js'
  },
  {
    url: 'https://unpkg.com/pizzip@3.1.4/dist/pizzip-utils.min.js',
    filename: 'pizzip-utils.min.js'
  },
  {
    url: 'https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js',
    filename: 'FileSaver.min.js'
  },
  {
    url: 'https://cdnjs.cloudflare.com/ajax/libs/docxtemplater/3.37.0/docxtemplater.js',
    filename: 'docxtemplater.js'
  },
  {
    url: 'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/pdfmake.min.js',
    filename: 'pdfmake.min.js'
  },
  {
    url: 'https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/vfs_fonts.js',
    filename: 'vfs_fonts.js'
  }
];

// Ensure lib directory exists
if (!fs.existsSync('lib')) {
  fs.mkdirSync('lib');
}

// Download function
async function downloadFile(url, filePath) {
  console.log(`Downloading ${url}...`);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.statusText}`);
  }
  
  // Ensure the directory exists
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  // Download the file
  const fileStream = fs.createWriteStream(filePath);
  await pipeline(response.body, fileStream);
  console.log(`Downloaded ${filePath}`);
}

// Download all libraries
async function downloadLibraries() {
  try {
    // Create lib directory if it doesn't exist
    if (!fs.existsSync('lib')) {
      fs.mkdirSync('lib', { recursive: true });
    }
    
    // Download each file
    for (const lib of libs) {
      const filePath = path.join('lib', lib.filename);
      await downloadFile(lib.url, filePath);
    }
    
    console.log('\n✅ All libraries downloaded successfully!');
    console.log('You can now start the application with: npm start');
  } catch (error) {
    console.error('❌ Error downloading libraries:', error.message);
    process.exit(1);
  }
}

// Run the download
downloadLibraries();
