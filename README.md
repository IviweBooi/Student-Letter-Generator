# Student Letter Generator

A simple, client-side web application that allows subwardens to generate personalized PDF letters for multiple students using a DOCX template.

## Features

- Upload a DOCX template with placeholders (`{{name}}` and `{{room}}`)
- Add multiple students with their name and room number
- Preview the list of students before generating letters
- Generate and download personalized letters for all students at once
- Clean, responsive user interface
- No server required - everything runs in the browser

## Getting Started

1. **Clone or download** this repository to your computer
2. **Open** the `index.html` file in a modern web browser (Chrome, Firefox, Edge, etc.)
3. **Create a template** in Microsoft Word or similar:
   - Use `{{name}}` where you want the student's name to appear
   - Use `{{room}}` where you want the room number to appear
   - Save the file with a `.docx` extension

## How to Use

1. **Upload your template** by clicking "Choose a DOCX template file" and selecting your file
2. **Add students** by entering their name and room number
   - Click "+ Add Another Student" to add more students
   - Click the "×" button to remove a student
3. **Preview** the list of students in the Preview section
4. **Click "Generate Letters"** to create and download personalized letters for all students

## Example Template

```
[Your Institution's Letterhead]

[Date]

Dear {{name}},

We are pleased to inform you that your room assignment for the upcoming semester has been confirmed. You have been assigned to Room {{room}} in the residence hall.

Please ensure that you complete your check-in process by [check-in date]. If you have any questions or need to request a room change, please contact the housing office at [contact information].

We look forward to welcoming you to campus!

Sincerely,
[Your Name]
[Your Position]
```

## Technical Notes

- The application uses the following libraries:
  - docxtemplater: For processing DOCX templates
  - PizZip: For working with DOCX files
  - FileSaver.js: For saving files in the browser
  - pdfmake: For PDF generation (currently saves as DOCX due to browser limitations)

## Limitations

- The current implementation saves files as DOCX instead of PDF due to browser limitations with client-side DOCX to PDF conversion
- For a production environment with PDF output, consider using a server-side solution or a service like PDFTron or CloudConvert

## Browser Support

This application works best in modern browsers that support the following features:
- File API
- Blob and FileReader APIs
- Promises

## License

This project is open source and available under the MIT License.
