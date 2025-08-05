// Namdapha House Brand Colors
export const COLORS = {
  // Primary brand colors from logo
  primary: {
    dark: '#2F0046',      // Dark shade of purple (mid area)
    medium: '#48006B',    // Medium purple 
    light: '#C999E1',     // Light purple (around edges)
  },
  
  // Dark theme colors
  background: {
    primary: '#0a0a0a',   // Main background
    secondary: '#1a1a1a', // Card/section backgrounds
    tertiary: '#2a2a2a',  // Elevated elements
  },
  
  text: {
    primary: '#ffffff',   // Main text
    secondary: '#e0e0e0', // Secondary text
    muted: '#a0a0a0',     // Muted text
    accent: '#C999E1',    // Accent text (light purple)
  },
  
  // Semantic colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  
  // UI colors
  border: '#374151',
  hover: 'rgba(201, 153, 225, 0.1)', // Light purple with opacity
  focus: 'rgba(201, 153, 225, 0.3)',
  
  // Forest theme colors
  forest: {
    darkGreen: '#0f3d3e',
    mediumGreen: '#2d5d2f',
    lightGreen: '#4a8f4f',
    road: '#8b7355',
    tiger: '#ff8c42'
  },
  
  // Animation colors
  butterfly: '#ffffff',
  
  // Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #2F0046 0%, #48006B 50%, #C999E1 100%)',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
    forest: 'linear-gradient(180deg, #0f3d3e 0%, #2d5d2f 100%)',
  }
};

// CSS Custom Properties for easy usage
export const CSS_VARIABLES = `
  :root {
    /* Primary Colors */
    --color-primary-dark: ${COLORS.primary.dark};
    --color-primary-medium: ${COLORS.primary.medium};
    --color-primary-light: ${COLORS.primary.light};
    
    /* Background Colors */
    --color-bg-primary: ${COLORS.background.primary};
    --color-bg-secondary: ${COLORS.background.secondary};
    --color-bg-tertiary: ${COLORS.background.tertiary};
    
    /* Text Colors */
    --color-text-primary: ${COLORS.text.primary};
    --color-text-secondary: ${COLORS.text.secondary};
    --color-text-muted: ${COLORS.text.muted};
    --color-text-accent: ${COLORS.text.accent};
    
    /* UI Colors */
    --color-border: ${COLORS.border};
    --color-hover: ${COLORS.hover};
    --color-focus: ${COLORS.focus};
    
    /* Forest Theme */
    --color-forest-dark: ${COLORS.forest.darkGreen};
    --color-forest-medium: ${COLORS.forest.mediumGreen};
    --color-forest-light: ${COLORS.forest.lightGreen};
    --color-road: ${COLORS.forest.road};
    --color-tiger: ${COLORS.forest.tiger};
    
    /* Gradients */
    --gradient-primary: ${COLORS.gradients.primary};
    --gradient-background: ${COLORS.gradients.background};
    --gradient-forest: ${COLORS.gradients.forest};
  }
`;

export default COLORS;