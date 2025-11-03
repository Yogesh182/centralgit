import { FFmpeg } from "@ffmpeg/ffmpeg";
import { toBlobURL } from "@ffmpeg/util";

let ffmpeg: FFmpeg | null = null;

async function loadFFmpeg(onProgress?: (progress: number) => void) {
  if (ffmpeg) return ffmpeg;

  ffmpeg = new FFmpeg();

  ffmpeg.on("log", ({ message }) => {
    console.log(message);
  });

  ffmpeg.on("progress", ({ progress }) => {
    if (onProgress) {
      onProgress(progress);
    }
  });

  const baseURL = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, "text/javascript"),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, "application/wasm"),
  });

  return ffmpeg;
}

function getQualitySettings(quality: string): { width: number; height: number } {
  switch (quality) {
    case "high":
      return { width: 1920, height: 1080 };
    case "medium":
      return { width: 1280, height: 720 };
    case "low":
      return { width: 854, height: 480 };
    default:
      return { width: 1280, height: 720 };
  }
}

async function dataURLToBlob(dataURL: string): Promise<Uint8Array> {
  const response = await fetch(dataURL);
  const blob = await response.blob();
  return new Uint8Array(await blob.arrayBuffer());
}

export async function generateVideo(
  pages: string[],
  settings: {
    duration: number;
    transition: string;
    quality: string;
  },
  onProgress?: (progress: number) => void
): Promise<string> {
  const ffmpegInstance = await loadFFmpeg((progress) => {
    if (onProgress) {
      onProgress(progress * 0.8);
    }
  });

  const { width, height } = getQualitySettings(settings.quality);

  for (let i = 0; i < pages.length; i++) {
    const imageData = await dataURLToBlob(pages[i]);
    await ffmpegInstance.writeFile(`image${i}.png`, imageData);

    if (onProgress) {
      onProgress((i / pages.length) * 0.2);
    }
  }

  let filterComplex = "";
  let inputs = "";

  for (let i = 0; i < pages.length; i++) {
    inputs += `-loop 1 -t ${settings.duration} -i image${i}.png `;
  }

  if (settings.transition === "fade" && pages.length > 1) {
    const transitionDuration = 0.5;
    let currentStream = "[0:v]";

    for (let i = 0; i < pages.length - 1; i++) {
      const nextStream = `[${i + 1}:v]`;
      const outputStream = i === pages.length - 2 ? "[outv]" : `[v${i}]`;

      filterComplex += `${currentStream}scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}a];`;
      filterComplex += `${nextStream}scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}b];`;
      filterComplex += `[v${i}a][v${i}b]xfade=transition=fade:duration=${transitionDuration}:offset=${
        settings.duration - transitionDuration
      }${outputStream};`;

      currentStream = outputStream;
    }
  } else if (settings.transition === "slide" && pages.length > 1) {
    const transitionDuration = 0.5;
    let currentStream = "[0:v]";

    for (let i = 0; i < pages.length - 1; i++) {
      const nextStream = `[${i + 1}:v]`;
      const outputStream = i === pages.length - 2 ? "[outv]" : `[v${i}]`;

      filterComplex += `${currentStream}scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}a];`;
      filterComplex += `${nextStream}scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}b];`;
      filterComplex += `[v${i}a][v${i}b]xfade=transition=slideleft:duration=${transitionDuration}:offset=${
        settings.duration - transitionDuration
      }${outputStream};`;

      currentStream = outputStream;
    }
  } else {
    for (let i = 0; i < pages.length; i++) {
      filterComplex += `[${i}:v]scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,format=yuv420p[v${i}];`;
    }
    filterComplex += pages.map((_, i) => `[v${i}]`).join("") + `concat=n=${pages.length}:v=1:a=0[outv]`;
  }

  const args = inputs.trim().split(" ");
  args.push("-filter_complex", filterComplex);
  args.push("-map", "[outv]");
  args.push("-c:v", "libx264");
  args.push("-preset", "medium");
  args.push("-crf", "23");
  args.push("-pix_fmt", "yuv420p");
  args.push("output.mp4");

  await ffmpegInstance.exec(args);

  const data = await ffmpegInstance.readFile("output.mp4");
  const blob = new Blob([data as BlobPart], { type: "video/mp4" });
  const url = URL.createObjectURL(blob);

  for (let i = 0; i < pages.length; i++) {
    await ffmpegInstance.deleteFile(`image${i}.png`);
  }
  await ffmpegInstance.deleteFile("output.mp4");

  if (onProgress) {
    onProgress(1);
  }

  return url;
}
