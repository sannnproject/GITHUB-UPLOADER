export function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

export function isIgnoredZipEntry(name: string): boolean {
  return (
    name.startsWith("__MACOSX/") ||
    name.includes("/.DS_Store") ||
    name.endsWith(".DS_Store")
  );
}

export function detectSingleRootPrefix(
  entries: Array<{ name: string; dir: boolean }>
): string {
  let rootFolder: string | null = null;
  let isSingleRoot = true;

  for (const entry of entries) {
    if (entry.dir) continue;
    const parts = entry.name.split("/");
    if (parts.length === 1) {
      isSingleRoot = false;
      break;
    }
    if (parts.length > 1) {
      if (rootFolder === null) {
        rootFolder = parts[0];
      } else if (rootFolder !== parts[0]) {
        isSingleRoot = false;
        break;
      }
    }
  }

  return isSingleRoot && rootFolder ? `${rootFolder}/` : "";
}

export function buildTargetPath(
  relativePath: string,
  targetFolder: string
): string {
  const cleanFolder = targetFolder.trim().replace(/^\/+|\/+$/g, "");
  const cleanFile = relativePath.replace(/^\/+/, "");
  return cleanFolder ? `${cleanFolder}/${cleanFile}` : cleanFile;
}
