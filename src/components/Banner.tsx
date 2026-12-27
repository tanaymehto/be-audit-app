import { Image, useWindowDimensions, type ImageSourcePropType } from 'react-native';
import { PAGE_MAX_WIDTH, PAGE_PADDING } from './ui';

/**
 * A picture across the full width of a Page, past its padding.
 * The size is set in numbers: phones lay out aspectRatio with negative margins wider than the screen.
 */
export function Banner({ source, ratio, label }: { source: ImageSourcePropType; ratio: number; label: string }) {
  const width = Math.min(useWindowDimensions().width, PAGE_MAX_WIDTH);
  return (
    <Image
      source={source}
      accessibilityLabel={label}
      style={{ width, height: width / ratio, marginTop: -PAGE_PADDING, marginLeft: -PAGE_PADDING, alignSelf: 'flex-start' }}
    />
  );
}
