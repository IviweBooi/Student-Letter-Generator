@echo off
echo Setting up Student Letter Generator...
echo.

REM Create lib directory if it doesn't exist
if not exist "lib" mkdir lib

REM Download required libraries
echo Downloading required libraries...

powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://cdnjs.cloudflare.com/ajax/libs/docxtemplater/3.37.0/docxtemplater.js', 'lib\docxtemplater.js')"
powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://unpkg.com/pizzip@3.1.4/dist/pizzip.min.js', 'lib\pizzip.min.js')"
powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://unpkg.com/pizzip@3.1.4/dist/pizzip-utils.min.js', 'lib\pizzip-utils.min.js')"
powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js', 'lib\FileSaver.min.js')"
powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/pdfmake.min.js', 'lib\pdfmake.min.js')"
powershell -Command "(New-Object System.Net.WebClient).DownloadFile('https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.2.7/vfs_fonts.js', 'lib\vfs_fonts.js')"

echo.
echo Setup complete! You can now open index.html in your browser.
pause
