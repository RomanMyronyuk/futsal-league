/**
 * Shares a PNG via the system share sheet (phones) or downloads it.
 * Returns how the image was delivered.
 */
export const shareImage = async (
  blob: Blob,
  fileName: string,
  title: string
): Promise<'shared' | 'downloaded' | 'cancelled'> => {
  const file = new File([blob], fileName, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title });
      return 'shared';
    } catch (error) {
      if ((error as DOMException)?.name === 'AbortError') return 'cancelled';
      // e.g. the share sheet is not allowed here: fall through to download
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
};
