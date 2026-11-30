import { toBlob } from 'html-to-image';

let fontCssPromise: Promise<string | undefined> | null = null;

const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

/**
 * html-to-image cannot read cross-origin Google Fonts stylesheets (cssRules is blocked),
 * so the card would render in a fallback font. Fetch the stylesheet ourselves (Google
 * serves it with CORS) and inline the latin + cyrillic font files as data URLs.
 */
const getFontEmbedCss = (): Promise<string | undefined> => {
  if (fontCssPromise) return fontCssPromise;
  fontCssPromise = (async () => {
    const link = document.querySelector<HTMLLinkElement>('link[href*="fonts.googleapis.com/css"]');
    if (!link) return undefined;
    const css = await (await fetch(link.href)).text();
    const blocks = css.match(/@font-face\s*{[^}]*}/g) ?? [];
    // Keep only subsets we actually render (latin, cyrillic)
    const wanted = blocks.filter(b => /U\+0000-00FF|U\+0400-045F|U\+0301/.test(b));
    const inlined = await Promise.all(
      wanted.map(async block => {
        const url = block.match(/url\((https:[^)]+)\)/)?.[1];
        if (!url) return block;
        const data = await toDataUrl(await (await fetch(url)).blob());
        return block.replace(url, data);
      })
    );
    return inlined.join('\n');
  })().catch(error => {
    console.warn('Could not embed web fonts', error);
    fontCssPromise = null;
    return undefined;
  });
  return fontCssPromise;
};

/**
 * Captures a DOM node as PNG and shares it (mobile share sheet) or downloads it.
 * Returns how the image was delivered.
 */
export const shareNodeAsImage = async (
  node: HTMLElement,
  fileName: string,
  title: string
): Promise<'shared' | 'downloaded' | 'cancelled'> => {
  const fontEmbedCSS = await getFontEmbedCss();
  const blob = await toBlob(node, {
    pixelRatio: 1,
    backgroundColor: '#0f1419',
    // We supply the font CSS ourselves; skip html-to-image's own (CORS-failing) lookup
    ...(fontEmbedCSS ? { fontEmbedCSS } : { skipFonts: true }),
  });
  if (!blob) throw new Error('Не вдалося створити зображення');

  const file = new File([blob], fileName, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title });
      return 'shared';
    } catch (error) {
      if ((error as DOMException)?.name === 'AbortError') return 'cancelled';
      // Fall through to download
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
