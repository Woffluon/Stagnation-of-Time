/**
 * Scene Configuration Constants
 * Centralized values for consistent scene layout and camera behavior
 */

export const SCENE_CONFIG = {
  /**
   * Vertical spacing between scenes (in world units)
   * Each scene is positioned 18 units apart on the Y axis (increased from 14)
   */
  VERTICAL_SPACING: 18,

  /**
   * Camera Y offset from scene center
   * Positions camera slightly above the focal point
   */
  CAMERA_OFFSET: 0.5,

  /**
   * Camera Z distance from scene
   * Responsive: closer on mobile for better framing
   */
  CAMERA_DISTANCE: {
    MOBILE: 10,
    DESKTOP: 8.5,
  },

  /**
   * Fog density range [min, max]
   * Fog increases as user scrolls through scenes
   */
  FOG_DENSITY: {
    MIN: 0.02,
    MAX: 0.05,
  },

  /**
   * Parallax effect strength
   * Controls mouse-based camera movement
   */
  PARALLAX_STRENGTH: {
    MOBILE: 0.15,
    DESKTOP: 0.3,
  },

  /**
   * Camera breathing effect amplitude
   * Subtle Z-axis oscillation for organic feel
   */
  BREATHE_AMPLITUDE: 0.2,
} as const;
