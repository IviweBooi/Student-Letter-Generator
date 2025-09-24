// Global variables
let templateFile = null;
let students = [];
let generatedFiles = []; // Store generated files for preview and download

// DOM Elements
const templateUpload = document.getElementById('template-upload');
const templatePreview = document.getElementById('template-preview');
const studentForms = document.getElementById('student-forms');
const addStudentBtn = document.getElementById('add-student');
const studentList = document.getElementById('student-list');
const generateBtn = document.getElementById('generate-letters');
const statusDiv = document.getElementById('status');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Add first student form by default
    addStudentForm();
    
    // Set up event listeners
    setupFileUpload();
    addStudentBtn.addEventListener('click', addStudentForm);
    document.getElementById('download-all').addEventListener('click', downloadAllFiles);
    
    // Add generate button click handler
    generateBtn.addEventListener('click', generateLetters);
});

/**
 * Sets up file upload with drag and drop
 */
function setupFileUpload() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('template-upload');
    const preview = document.getElementById('template-preview');
    const removeBtn = preview.querySelector('.remove-file');

    // Handle drag over
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    // Highlight drop zone when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    // Remove highlight when item is dragged away
    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    // Handle dropped files
    dropZone.addEventListener('drop', handleDrop, false);
    
    // Handle file selection via input
    fileInput.addEventListener('change', handleFileSelect, false);
    
    // Handle remove file button
    removeBtn.addEventListener('click', resetFileUpload);
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function highlight() {
    document.getElementById('drop-zone').classList.add('drag-over');
}

function unhighlight() {
    document.getElementById('drop-zone').classList.remove('drag-over');
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

function handleFileSelect(e) {
    handleFiles(this.files);
}

function handleFiles(files) {
    if (files.length > 0) {
        const file = files[0];
        if (file.name.endsWith('.docx')) {
            updateFilePreview(file);
            handleTemplateUpload({ target: { files: [file] } });
        } else {
            showStatus('Please upload a valid .docx file', 'error');
        }
    }
}

function updateFilePreview(file) {
    const preview = document.getElementById('template-preview');
    const fileSizeMB = (file.size / 1024).toFixed(2);
    
    preview.innerHTML = `
        <div class="file-preview">
            <i class="fas fa-file-word"></i>
            <div class="file-info">
                <span class="file-name">${file.name}</span>
                <span class="file-size">${fileSizeMB} KB</span>
            </div>
            <button class="remove-file" title="Remove file">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add event listener to the new remove button
    const removeBtn = preview.querySelector('.remove-file');
    removeBtn.addEventListener('click', resetFileUpload);
    
    preview.style.display = 'block';
    document.querySelector('.upload-content').style.display = 'none';
}

function resetFileUpload() {
    const fileInput = document.getElementById('template-upload');
    const preview = document.getElementById('template-preview');
    const uploadContent = document.querySelector('.upload-content');
    
    // Reset the file input
    fileInput.value = '';
    
    // Reset the preview
    preview.style.display = 'none';
    preview.querySelector('.file-name').textContent = 'No template selected';
    preview.querySelector('.file-size').textContent = '';
    
    // Show the upload prompt
    uploadContent.style.display = 'block';
    
    // Clear the template file
    templateFile = null;
    updateGenerateButton();
}

/**
 * Handles the template file upload
 */
function handleTemplateUpload(event) {
    const file = event.target.files ? event.target.files[0] : event;
    if (!file) {
        showStatus('No file selected', 'error');
        return;
    }
    
    // Check if the file is a DOCX
    if (!file.name.endsWith('.docx')) {
        showStatus('Please upload a .docx file', 'error');
        return;
    }
    
    // Store the template file
    templateFile = file;
    updateFilePreview(file);
    updateGenerateButton();
    showStatus('Template loaded successfully!', 'success');
    
    // Hide download preview when a new template is loaded
    document.getElementById('download-preview-section').style.display = 'none';
    generatedFiles = [];
}

/**
 * Adds a new student form
 */
function addStudentForm() {
    const formId = `student-${Date.now()}`;
    const form = document.createElement('div');
    form.className = 'student-form';
    form.id = formId;
    
    form.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <label for="${formId}-name">Student Name</label>
                <input type="text" id="${formId}-name" class="student-name" placeholder="Enter student name" required>
            </div>
            <div class="form-group">
                <label for="${formId}-room">Room Number</label>
                <input type="text" id="${formId}-room" class="student-room" placeholder="Enter room number" required>
            </div>
            <button type="button" class="remove-student" data-form="${formId}" aria-label="Remove student">
                <i class="fas fa-times-circle"></i>
            </button>
        </div>
    `;
    
    studentForms.appendChild(form);
    
    // Add event listener to the remove button
    const removeBtn = form.querySelector('.remove-student');
    removeBtn.addEventListener('click', () => removeStudentForm(formId));
    
    // Add input event listeners to update the student list
    const nameInput = form.querySelector('.student-name');
    const roomInput = form.querySelector('.student-room');
    
    const updateHandler = () => {
        updateStudentList();
        updateGenerateButton();
    };
    
    nameInput.addEventListener('input', updateHandler);
    roomInput.addEventListener('input', updateHandler);
    
    updateStudentList();
    updateGenerateButton();
}

/**
 * Removes a student form
 */
function removeStudentForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        studentForms.removeChild(form);
        updateStudentList();
        updateGenerateButton();
    }
}

/**
 * Updates the student list preview
 */
function updateStudentList() {
    students = [];
    const forms = document.querySelectorAll('.student-form');
    
    forms.forEach(form => {
        const nameInput = form.querySelector('.student-name');
        const roomInput = form.querySelector('.student-room');
        
        if (nameInput && roomInput && nameInput.value.trim() !== '' && roomInput.value.trim() !== '') {
            students.push({
                name: nameInput.value.trim(),
                room: roomInput.value.trim()
            });
        }
    });
    
    // Update the preview
    if (students.length > 0) {
        let html = '<ul>';
        students.forEach(student => {
            html += `<li>${student.name} (Room: ${student.room})</li>`;
        });
        html += '</ul>';
        studentList.innerHTML = html;
    } else {
        studentList.innerHTML = '<p>No students added yet.</p>';
    }
    
    updateGenerateButton();
}

/**
 * Updates the generate button state based on form validity
 */
function updateGenerateButton() {
    generateBtn.disabled = !(templateFile && students.length > 0);
}

/**
 * Shows a status message
 */
function showStatus(message, type = 'success') {
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    
    // Hide status after 5 seconds
    if (type !== 'error') {
        setTimeout(() => {
            statusDiv.className = 'status';
            statusDiv.textContent = '';
        }, 5000);
    }
}

/**
 * Generates letters for all students
 */
async function generateLetters() {
    if (!templateFile) {
        showStatus('Please upload a template file first', 'error');
        return;
    }
    
    if (students.length === 0) {
        showStatus('Please add at least one student', 'error');
        return;
    }
    
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';
    
    try {
        // Show loading status
        showStatus(`Generating ${students.length} letter(s), please wait...`);
        
        // Read the template file
        const arrayBuffer = await readFileAsArrayBuffer(templateFile);
        
        // Process each student with progress tracking
        let successCount = 0;
        const results = [];
        
        for (let i = 0; i < students.length; i++) {
            const student = students[i];
            try {
                showStatus(`Generating letter ${i + 1} of ${students.length}: ${student.name}...`);
                const result = await generateLetter(arrayBuffer, student);
                results.push({ student, success: true, result });
                successCount++;
            } catch (error) {
                console.error(`Error generating letter for ${student.name}:`, error);
                results.push({ student, success: false, error: error.message });
            }
        }
        
        // Show summary of results
        if (successCount === students.length) {
            showStatus(`Successfully generated all ${successCount} letters!`, 'success');
        } else if (successCount > 0) {
            const failedCount = students.length - successCount;
            showStatus(`Generated ${successCount} letters, but failed to generate ${failedCount}. Check console for details.`, 'error');
        } else {
            showStatus('Failed to generate any letters. Please check the console for errors.', 'error');
        }
        
    } catch (error) {
        console.error('Error in generateLetters:', error);
        showStatus(`Error: ${error.message || 'An unknown error occurred'}. Please check the console for details.`, 'error');
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Letters';
    }
}

/**
 * Generates a single letter for a student
 */
async function generateLetter(templateArrayBuffer, student) {
    return new Promise((resolve, reject) => {
        try {
            // Load the docxtemplater with PizZip
            const zip = new PizZip(templateArrayBuffer);
            try {
                const doc = new docxtemplater();
                doc.loadZip(zip);
                doc.setOptions({
                    delimiters: {
                        start: '{',
                        end: '}'
                    }
                });
                
                // Set the template variables
                doc.setData({
                    name: student.name,
                    room: student.room
                });
                
                try {
                    // Render the document
                    doc.render();
                    
                    // Generate the DOCX
                    const out = doc.getZip().generate({
                        type: 'blob',
                        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                    });
                    
                    // Add to generated files for preview
                    const fileName = `Letter_${student.name.replace(/\s+/g, '_')}_${student.room}.docx`;
                    generatedFiles.push({
                        name: fileName,
                        blob: out
                    });
                    
                    // Update the preview
                    updateDownloadPreview();
                    
                    resolve(fileName);
                } catch (error) {
                    const e = {
                        message: 'Error rendering template',
                        name: 'RenderingError',
                        properties: {
                            explanation: 'Error in docxtemplater rendering',
                            ...error.properties
                        },
                        stack: error.stack
                    };
                    console.error(JSON.stringify({ error: e }));
                    reject(error);
                }
            } catch (error) {
                reject(new Error(`Failed to load template: ${error.message}`));
                return;
            }
            
            // This code is now moved into the zip.loadAsync promise chain above
            
        } catch (error) {
            console.error('Error in generateLetter:', error);
            reject(new Error(`Failed to generate letter for ${student.name}: ${error.message}`));
        }
    });
}

// Update the download preview
function updateDownloadPreview() {
    const fileList = document.getElementById('file-list');
    const fileCount = document.getElementById('file-count');
    
    fileList.innerHTML = '';
    
    if (generatedFiles.length === 0) {
        fileList.innerHTML = '<li>No files generated yet.</li>';
        fileCount.textContent = '0';
        return;
    }
    
    generatedFiles.forEach((file, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="file-name">${file.name}</span>
            <button class="btn small" data-index="${index}">Download</button>
        `;
        
        // Add click event to individual download buttons
        const downloadBtn = li.querySelector('button');
        downloadBtn.addEventListener('click', () => {
            saveAs(file.blob, file.name);
        });
        
        fileList.appendChild(li);
    });
    
    fileCount.textContent = generatedFiles.length;
    // Show the download preview section
    document.getElementById('download-preview-section').style.display = 'block';
}

// Download all generated files
function downloadAllFiles() {
    if (generatedFiles.length === 0) {
        showStatus('No files to download', 'error');
        return;
    }
    
    generatedFiles.forEach(file => {
        saveAs(file.blob, file.name);
    });
    
    showStatus(`Downloaded ${generatedFiles.length} files`, 'success');
}

/**
 * Helper function to read a file as an ArrayBuffer
 */
function readFileAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error('No file provided'));
            return;
        }

        const reader = new FileReader();
        
        reader.onload = (e) => {
            if (e.target.error) {
                reject(new Error(`File read error: ${e.target.error}`));
                return;
            }
            resolve(e.target.result);
        };
        
        reader.onerror = (e) => {
            let errorMessage = 'Error reading file';
            switch (e.target.error.code) {
                case e.target.error.NOT_FOUND_ERR:
                    errorMessage = 'File not found';
                    break;
                case e.target.error.NOT_READABLE_ERR:
                    errorMessage = 'File is not readable';
                    break;
                case e.target.error.ABORT_ERR:
                    errorMessage = 'File read was aborted';
                    break;
                default:
                    errorMessage = 'An error occurred reading the file';
            }
            reject(new Error(errorMessage));
        };
        
        reader.onabort = () => {
            reject(new Error('File read was aborted'));
        };
        
        try {
            reader.readAsArrayBuffer(file);
        } catch (error) {
            reject(new Error(`Failed to read file: ${error.message}`));
        }
    });
}

// Note: For a complete client-side solution, you would need to include additional libraries
// for DOCX to PDF conversion, such as docx-pdf.js or a service like PDFTron, CloudConvert, etc.
// The current implementation saves as DOCX instead of PDF due to browser limitations.
