export type TWallpaperOptions = {
  colors: string[]
  image: TWallpaperImage
  pattern: TWallpaperPattern
  animate: TWallpaperAnimate,
  fps: number
  onRender: (data: string) => void
}

export type TWallpaper = Partial<TWallpaperOptions>

export type TWallpaperImage = Partial<{
  source: string,
  width: number
  height: number
}>

export type TWallpaperPattern = Partial<{
  type: 'dot' | 'plus' | 'line' | 'image' | 'none',
  options: TWallpaperPatternOptions
}>

export type TWallpaperPatternOptions = Partial<{
  size: number
  scale: number
  angle: number
  x: number
  y: number
}>

export type TWallpaperAnimate = Partial<{
  name: 'pulse' | 'rotate' | 'move' | 'fade' | 'none'
  duration: number
  easing: string
  delay: number
  iteration: string
  direction: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'
  fillMode: 'none' | 'forwards' | 'backwards' | 'both'
}>

export type TWallpaperGradient = {
  color: string
  stop: number
}
