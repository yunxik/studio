import { TWallpaperPattern, TWallpaperAnimate, TWallpaperImage, TWallpaperGradient } from './types'
import {
  isDef,
  isFunc,
  isArr,
  isNum,
  isObj,
  isStr,
  isEmpty,
  inRange,
  random,
  color
} from './utils'

export const twallpaper = (
  pattern: TWallpaperPattern,
  colors: string[],
  image: TWallpaperImage
) => {
  const {
    type,
    options
  } = pattern

  let {
    size: psize,
    scale: pscale,
    angle: pangle,
    x: px,
    y: py
  } = options || {}

  let size = isNum(psize) ? psize : 30
  let scale = isNum(pscale) ? pscale : 1
  let angle = isNum(pangle) ? pangle : 0
  let x = isNum(px) ? px : 0
  let y = isNum(py) ? py : 0
  
  const patterns: any = {
    'dot': (ctx: any) => {
      ctx.scale(scale, scale)
      ctx.arc(size, size, size, 0, 2 * Math.PI)
    },
    'plus': (ctx: any) => {
      ctx.scale(scale, scale)
      ctx.moveTo(0, size)
      ctx.lineTo(size * 2, size)
      ctx.moveTo(size, 0)
      ctx.lineTo(size, size * 2)
    },
    'line': (ctx: any) => {
      ctx.scale(scale, scale)
      ctx.moveTo(0, 0)
      ctx.lineTo(0, size)
    },
    'image': (ctx: any) => {
      let {
        source,
        width: pwidth,
        height: pheight,
      } = image
    
      const width = isNum(pwidth) ? pwidth : size
      const height = isNum(pheight) ? pheight : size

      if (!source) return;

      let img = new Image()
      img.crossOrigin = 'anonymous'; // Fix for tainted canvas
      img.src = source as string
      
      try {
        ctx.scale(scale, scale)
        ctx.drawImage(img, 0, 0, width, height)
      } catch (e) {
        console.error("Failed to draw image", e);
      }
    },
    'none': () => {}
  }

  const render = () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const patternSize = size * 2
    
    canvas.width = patternSize
    canvas.height = patternSize

    if (isDef(patterns[type])) {
      ctx!.beginPath()
      patterns[type](ctx)

      if (isArr(colors) && !isEmpty(colors)) {
        if (type === 'dot') {
          ctx!.fillStyle = colors[0]
          ctx!.fill()
        } else {
          ctx!.strokeStyle = colors[0]
          ctx!.stroke()
        }
      }
    }

    let result = ''
    if (isArr(colors) && !isEmpty(colors) && colors.length >= 2) {
      result = `url(${canvas.toDataURL()}), `

      let gradients: TWallpaperGradient[] = []
      colors.forEach(color => {
        gradients.push({
          color: color,
          stop: 0
        })
      })

      result += color.gradient(gradients)
    } else {
      result = `url(${canvas.toDataURL()})`
    }

    return result
  }

  const update = (animate: TWallpaperAnimate) => {
    let {
      name,
      direction
    } = animate || {};

    const animations: any = {
      'pulse': () => {
        if (direction === 'normal') {
          scale += 0.01
          if (scale > 2) direction = 'alternate'
        } else if (direction === 'alternate') {
          scale -= 0.01
          if (scale < 1) direction = 'normal'
        }
      },
      'rotate': () => {
        angle += 1
      },
      'move': () => {
        x += 1
        y += 1
      },
      'fade': () => {},
      'none': () => {}
    }

    if (name && isDef(animations[name])) {
      animations[name]()
    }
  }

  return {
    render,
    update
  }
}
