# Quick Start Guide

## Running the Application

### Development Mode

```bash
cd pdf-to-video
npm run dev
```

Then open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

## Using the PDF to Video Converter

### Step 1: Upload PDF
- Click the upload area or drag and drop a PDF file
- Supported: PDF files up to 50MB
- The app will automatically extract all pages

### Step 2: Configure Settings
Once your PDF is loaded, adjust the video settings:

**Duration per Page**
- Range: 1-10 seconds
- Default: 2 seconds
- Controls how long each page appears in the video

**Transition Effect**
- **Fade**: Smooth fade transition between pages
- **Slide**: Sliding transition effect
- **None**: Instant page changes

**Video Quality**
- **High (1080p)**: Best quality, larger file size
- **Medium (720p)**: Balanced quality and size
- **Low (480p)**: Smaller file size, faster processing

### Step 3: Generate Video
- Click "Generate Video" button
- Wait for processing (progress bar shows status)
- Processing time depends on:
  - Number of pages
  - Selected quality
  - Your device performance

### Step 4: Preview & Download
- Preview the generated video
- Click "Download Video" to save as MP4
- Video filename: `pdf-video-[timestamp].mp4`

## Tips for Best Results

### Performance
- **Small PDFs (1-10 pages)**: Process in seconds
- **Medium PDFs (10-50 pages)**: May take 1-2 minutes
- **Large PDFs (50+ pages)**: Can take several minutes

### Quality Recommendations
- **Presentations**: Use High quality with 3-5 seconds per page
- **Documents**: Use Medium quality with 2-3 seconds per page
- **Quick previews**: Use Low quality with 1-2 seconds per page

### Browser Recommendations
- Use Chrome or Edge for best performance
- Ensure sufficient RAM (4GB+ recommended)
- Close other tabs for large PDFs

## Troubleshooting

### "Failed to process PDF"
- Check if file is a valid PDF
- Try a smaller PDF file
- Refresh the page and try again

### "Failed to generate video"
- Reduce video quality setting
- Decrease duration per page
- Try with fewer pages

### Slow Processing
- Close other browser tabs
- Use a lower quality setting
- Reduce duration per page
- Try on a more powerful device

### Out of Memory
- Use smaller PDF files
- Lower the quality setting
- Process in smaller batches

## Technical Details

### File Processing
- All processing happens in your browser
- No files are uploaded to any server
- Complete privacy and security

### Browser Requirements
- Modern browser with WebAssembly support
- Minimum 2GB RAM available
- JavaScript enabled

### Supported Formats
- **Input**: PDF files only
- **Output**: MP4 video (H.264 codec)

## Need Help?

If you encounter issues:
1. Check browser console for errors (F12)
2. Try with a different PDF file
3. Clear browser cache and reload
4. Try a different browser

---

Enjoy creating videos from your PDFs! 🎬
