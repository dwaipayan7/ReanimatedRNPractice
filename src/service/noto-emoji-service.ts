import rawEmojiData from './noto-emoji.json';

export const emojiData = rawEmojiData as unknown as any;

const supportedCodepoints = new Set(
  emojiData.icons.map((icon: any) => icon.codepoint),
);

export const getEmojiAnimationUrl = (codepoint: string): string => {
  const normalizedCodepoint = codepoint.replace(/-/g, '_');
  return `https://fonts.gstatic.com/s/e/notoemoji/latest/${normalizedCodepoint}/lottie.json`;
};
export const isEmojiSupported = (codepoint: string): boolean => {
  const normalizedCodepoint = codepoint.replace(/-/g, '_');
  return supportedCodepoints.has(normalizedCodepoint);
};

export const getEmojiByName = (name: string) => {
  return emojiData.icons.find((icon: any) => icon?.name === name);
};
