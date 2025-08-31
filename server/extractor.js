import { PDFDocument } from 'pdf-lib';
import fs from 'fs/promises';
import { cleanText, isPdf, isImage } from './utils.js';
import Tesseract from 'tesseract.js';
import sharp from 'sharp';

export async function extractTextFromFile(file) {
  const { mimetype, path: filePath, originalname } = file;

  if (isPdf(mimetype) || /\.pdf$/i.test(originalname)) {
    const dataBuffer = await fs.readFile(filePath);
    const pdfDoc = await PDFDocument.load(dataBuffer);
    let text = '';

    const pages = pdfDoc.getPages();
    for (const page of pages) {
      // pdf-lib doesn’t have built-in text extraction (we simulate here)
      // For real extraction, you need a parser like pdfjs-dist
      text += `Page ${pages.indexOf(page) + 1}\n\n`; 
    }

    text = cleanText(text);
    return { method: 'pdf-lib', text };
  }

  if (isImage(mimetype)) {
    const preprocessedPath = filePath + '.prep.png';
    await sharp(filePath)
      .grayscale()
      .resize({ width: 2000, withoutEnlargement: true })
      .toFile(preprocessedPath);

    const { data: { text: raw } } = await Tesseract.recognize(preprocessedPath, 'eng');
    const text = cleanText(raw || '');
    return { method: 'ocr', text };
  }

  throw new Error('Unsupported file type. Please upload a PDF or an image.');
}
