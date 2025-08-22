import { TWallpaper } from './types'
import { twallpaper as twallpaperPattern } from './pattern'
import {
  isBrowser,
  isFunc,
  isObj,
  random,
  color,
  options as defaultOptions
} from './utils'

export const twallpaper = (
  el: HTMLElement | string,
  options: TWallpaper
) => {
  if (!isBrowser) return
  if (typeof el === 'string') el = document.querySelector(el) as HTMLElement
  if (el === null || typeof el !== 'object') return
  if (!el.style) return
  if (!isObj(options)) options = {}

  let {
    colors: colorsOpt,
    image: imageOpt,
    pattern: patternOpt,
    animate: animateOpt,
    fps: fpsOpt,
    onRender
  } = {
    ...defaultOptions,
    ...options
  }

  let id: number
  let last = 0
  let fps = (fpsOpt as number) > 0 && (fpsOpt as number) <= 60 ? fpsOpt : 30
  const delay = 1000 / (fps as number)
  const pattern = twallpaperPattern(patternOpt, colorsOpt, imageOpt)

  const play = () => {
    id = window.requestAnimationFrame(play)
    const now = performance.now()

    if (now - last < delay) return
    last = now
    
    pattern.update(animateOpt)
    
    el.style.backgroundImage = pattern.render()
    if (isFunc(onRender)) onRender(el.style.backgroundImage)
  }

  const pause = () => {
    window.cancelAnimationFrame(id)
  }
  
  const destroy = () => {
    pause()
    el.style.backgroundImage = ''
  }

  play()

  return {
    play,
    pause,
    destroy
  }
}

export { random, color }
export type { TWallpaper }
