/**
 * Animation utility functions for consistent animation patterns
 */

/**
 * Calculate stagger delay for sequential animations
 *
 * @param index - Index of the element in the sequence
 * @param baseDelay - Base delay in milliseconds (default: 100ms)
 * @returns Inline style object with animation delay
 *
 * @example
 * ```tsx
 * items.map((item, index) => (
 *   <div key={index} style={getStaggerDelay(index)}>
 *     {item}
 *   </div>
 * ))
 * ```
 */
export function getStaggerDelay(
  index: number,
  baseDelay: number = 100
): React.CSSProperties {
  return {
    animationDelay: `${index * baseDelay}ms`,
  };
}

/**
 * Generate animation class names conditionally based on visibility
 *
 * @param animation - Animation class name (e.g., 'animate-fade-in-up')
 * @param isVisible - Whether the element is visible
 * @returns Combined class string
 *
 * @example
 * ```tsx
 * const { isVisible, ref } = useScrollAnimation();
 *
 * return (
 *   <div ref={ref} className={getAnimationClass('animate-fade-in-up', isVisible)}>
 *     Content
 *   </div>
 * );
 * ```
 */
export function getAnimationClass(
  animation: string,
  isVisible: boolean
): string {
  return isVisible ? animation : "opacity-0";
}

/**
 * Predefined animation configurations for common use cases
 */
export const ANIMATIONS = {
  fadeIn: "animate-fade-in",
  fadeInUp: "animate-fade-in-up",
  fadeInDown: "animate-fade-in-down",
  fadeInLeft: "animate-fade-in-left",
  fadeInRight: "animate-fade-in-right",
  scaleIn: "animate-scale-in",
  bounceIn: "animate-bounce-in",
  slideUp: "animate-slide-up",
  pulseSoft: "animate-pulse-soft",
  glow: "animate-glow",
  float: "animate-float",
  accordionDown: "animate-accordion-down",
  accordionUp: "animate-accordion-up",
} as const;

/**
 * Predefined delay classes
 */
export const DELAYS = {
  short: "animation-delay-200",
  medium: "animation-delay-300",
  long: "animation-delay-400",
} as const;

/**
 * Predefined transition classes
 */
export const TRANSITIONS = {
  all: "transition-all",
  colors: "transition-colors",
  transform: "transition-transform",
} as const;
