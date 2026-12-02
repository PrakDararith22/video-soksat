import {loadFont as loadKhmer} from '@remotion/google-fonts/NotoSansKhmer';
import {loadFont as loadGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import {loadFont as loadArchivo} from '@remotion/google-fonts/Archivo';

/**
 * Noto Sans Khmer is the product's only font; Space Grotesk is used only for
 * Latin numerals, IDs and the URL so metrics get a sharper display voice.
 * loadFont() registers a delayRender() internally, so rendering waits for the
 * woff2 files before painting frame 0.
 */
const khmer = loadKhmer('normal', {
  weights: ['400', '500', '600', '700', '800'],
});

const grotesk = loadGrotesk('normal', {
  weights: ['400', '500', '600', '700'],
});

const archivo = loadArchivo('normal', {
  weights: ['400', '500', '600', '700', '800'],
});

export const FONT_KH = khmer.fontFamily;
export const FONT_LATIN = grotesk.fontFamily;
export const FONT_ARCHIVO = archivo.fontFamily;
