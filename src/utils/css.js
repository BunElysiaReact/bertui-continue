/**
 * CSS utilities
 */

export function getAnimationDuration(element, animationClass) {
  // Try to get duration from computed style
  if (element && animationClass) {
    // This is a simplification - real implementation
    // would parse the CSS or use getComputedStyle
    return 1000; // Default 1 second
  }
  return 1000;
} 