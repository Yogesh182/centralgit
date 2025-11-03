"use client";

import { useState } from "react";
import { generateVideo } from "@/lib/videoGenerator";

interface VideoSettings {
  duration: number;
  transition: string;
  quality: string;
}

interface VideoSettingsProps {
  settings: VideoSettings;
  onSettingsChange: (settings: VideoSettings) => void;
  pdfPages: string[];
  onVideoGenerated: (url: string) => void;
  setIsProcessing: (isProcessing: boolean) => void;
  setProgress: (progress: number) => void;
}

export default function VideoSettings({
  settings,
  onSettingsChange,
  pdfPages,
  onVideoGenerated,
  setIsProcessing,
  setProgress,
}: VideoSettingsProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setIsProcessing(true);
    setProgress(50);

    try {
      const videoUrl = await generateVideo(pdfPages, settings, (progress) => {
        setProgress(50 + progress * 0.5);
      });
      onVideoGenerated(videoUrl);
    } catch (error) {
      console.error("Error generating video:", error);
      alert("Failed to generate video. Please try again.");
      setIsProcessing(false);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Video Settings
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Duration per Page (seconds)
          </label>
          <input
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={settings.duration}
            onChange={(e) =>
              onSettingsChange({ ...settings, duration: parseFloat(e.target.value) })
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>1s</span>
            <span className="font-medium text-blue-600">{settings.duration}s</span>
            <span>10s</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Transition Effect
          </label>
          <select
            value={settings.transition}
            onChange={(e) =>
              onSettingsChange({ ...settings, transition: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="fade">Fade</option>
            <option value="slide">Slide</option>
            <option value="none">None</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Video Quality
          </label>
          <select
            value={settings.quality}
            onChange={(e) =>
              onSettingsChange({ ...settings, quality: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="high">High (1080p)</option>
            <option value="medium">Medium (720p)</option>
            <option value="low">Low (480p)</option>
          </select>
        </div>

        <div className="pt-4">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`
              w-full py-3 px-6 rounded-lg font-medium text-white
              transition-all duration-200 transform
              ${
                isGenerating
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg"
              }
            `}
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Generating Video...
              </span>
            ) : (
              "Generate Video"
            )}
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <span className="font-medium">Total Duration:</span>{" "}
            {(pdfPages.length * settings.duration).toFixed(1)} seconds
          </p>
          <p className="text-sm text-blue-800 mt-1">
            <span className="font-medium">Pages:</span> {pdfPages.length}
          </p>
        </div>
      </div>
    </div>
  );
}
