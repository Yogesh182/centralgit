# PDF to Video Converter

A modern web application that converts PDF documents into engaging video presentations. All processing happens client-side in your browser for maximum privacy and security.

## Features

- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- 📄 **PDF Upload**: Drag-and-drop or click to upload PDF files
- 🎬 **Video Generation**: Convert PDF pages to MP4 video format
- ⚙️ **Customizable Settings**:
  - Duration per page (1-10 seconds)
  - Transition effects (Fade, Slide, None)
  - Video quality (High 1080p, Medium 720p, Low 480p)
- 📊 **Progress Tracking**: Real-time progress indicator during conversion
- 👁️ **Preview**: Preview your video before downloading
- 💾 **Download**: Download generated video in MP4 format
- 🔒 **Privacy First**: All processing happens in your browser - files never leave your device

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern styling
- **pdf.js** - PDF rendering and page extraction
- **ffmpeg.wasm** - Client-side video generation
- **HTML5 Canvas** - Image processing

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd pdf-to-video
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## How to Use

1. **Upload PDF**: Click or drag-and-drop your PDF file into the upload area
2. **Preview Pages**: View thumbnails of all extracted PDF pages
3. **Configure Settings**: 
   - Adjust duration per page
   - Select transition effect
   - Choose video quality
4. **Generate Video**: Click "Generate Video" button
5. **Preview & Download**: Watch the preview and download your video

## Project Structure

```
pdf-to-video/
├── app/
│   ├── page.tsx          # Main application page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── PDFUploader.tsx   # PDF upload component
│   ├── VideoSettings.tsx # Video settings controls
│   ├── VideoPreview.tsx  # Video preview and download
│   └── ProgressBar.tsx   # Progress indicator
├── lib/
│   ├── pdfProcessor.ts   # PDF processing logic
│   └── videoGenerator.ts # Video generation logic
└── public/               # Static assets
```

## Browser Compatibility

This application works best in modern browsers that support:
- WebAssembly
- Canvas API
- File API
- Blob API

Recommended browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Notes

- **Large PDFs**: Processing time increases with the number of pages
- **Video Quality**: Higher quality settings require more processing time
- **Memory Usage**: Large PDFs may require significant browser memory
- **First Load**: Initial video generation may take longer as ffmpeg.wasm loads

## Limitations

- Maximum recommended PDF size: 50MB
- Processing happens in browser, so performance depends on device capabilities
- Very large PDFs (100+ pages) may cause memory issues on low-end devices

## Privacy & Security

All PDF processing and video generation happens entirely in your browser. Your files are never uploaded to any server, ensuring complete privacy and security.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on the project repository.

---

Built with ❤️ using Next.js, TypeScript, and modern web technologies.
