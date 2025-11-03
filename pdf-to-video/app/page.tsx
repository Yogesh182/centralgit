"use client";

import { useState } from "react";
import PDFUploader from "@/components/PDFUploader";
import VideoSettings from "@/components/VideoSettings";
import VideoPreview from "@/components/VideoPreview";
import ProgressBar from "@/components/ProgressBar";

export default function Home() {
  const [pdfPages, setPdfPages] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [settings, setSettings] = useState({
    duration: 2,
    transition: "fade",
    quality: "high",
  });

  const handlePdfUpload = () => {
    setVideoUrl(null);
    setProgress(0);
  };

  const handlePagesExtracted = (pages: string[]) => {
    setPdfPages(pages);
  };

  const handleVideoGenerated = (url: string) => {
    setVideoUrl(url);
    setIsProcessing(false);
    setProgress(100);
  };

  const handleSettingsChange = (newSettings: typeof settings) => {
    setSettings(newSettings);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            PDF to Video Converter
          </h1>
          <p className="text-gray-600 text-lg">
            Transform your PDF documents into engaging video presentations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <PDFUploader
              onPdfUpload={handlePdfUpload}
              onPagesExtracted={handlePagesExtracted}
              setProgress={setProgress}
            />

            {pdfPages.length > 0 && (
              <VideoSettings
                settings={settings}
                onSettingsChange={handleSettingsChange}
                pdfPages={pdfPages}
                onVideoGenerated={handleVideoGenerated}
                setIsProcessing={setIsProcessing}
                setProgress={setProgress}
              />
            )}
          </div>

          <div className="space-y-6">
            {isProcessing && (
              <ProgressBar progress={progress} />
            )}

            {videoUrl && (
              <VideoPreview videoUrl={videoUrl} />
            )}

            {pdfPages.length > 0 && !videoUrl && !isProcessing && (
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                  PDF Preview
                </h3>
                <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                  {pdfPages.map((page, index) => (
                    <div
                      key={index}
                      className="relative border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={page}
                        alt={`Page ${index + 1}`}
                        className="w-full h-auto"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                        <span className="text-white text-sm font-medium">
                          Page {index + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>All processing happens in your browser. Your files never leave your device.</p>
        </div>
      </div>
    </main>
  );
}
