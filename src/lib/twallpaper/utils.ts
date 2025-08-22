import { TWallpaperGradient } from './types'

export const isBrowser = typeof window !== 'undefined'
export const isDef = <T = any>(val?: T): val is T => typeof val !== 'undefined'
export const isFunc = (val: unknown): val is Function => typeof val === 'function'
export const isObj = (val: any): val is object => Object.prototype.toString.call(val) === '[object Object]'
export const isArr = (val: any): val is any[] => Array.isArray(val)
export const isStr = (val: unknown): val is string => typeof val === 'string'
export const isNum = (val: unknown): val is number => typeof val === 'number'
export const isEmpty = (val: any) => !val || val.length === 0
export const inRange = (val: number, min: number, max: number): boolean => val >= min && val <= max

export const random = (min: number, max: number, float = false) => {
  const val = Math.random() * (max - min) + min

  if (float) return val
  return Math.floor(val)
}

export const color = {
  name: (
    name:
      | 'black' | 'silver' | 'gray' | 'white' | 'maroon' | 'red' | 'purple' | 'fuchsia' | 'green'
      | 'lime' | 'olive' | 'yellow' | 'navy' | 'blue' | 'teal' | 'aqua' | 'orange' | 'aliceblue'
      | 'antiquewhite' | 'aquamarine' | 'azure' | 'beige' | 'bisque' | 'blanchedalmond'
      | 'blueviolet' | 'brown' | 'burlywood' | 'cadetblue' | 'chartreuse' | 'chocolate'
      | 'coral' | 'cornflowerblue' | 'cornsilk' | 'crimson' | 'cyan' | 'darkblue' | 'darkcyan'
      | 'darkgoldenrod' | 'darkgray' | 'darkgreen' | 'darkgrey' | 'darkkhaki' | 'darkmagenta'
      | 'darkolivegreen' | 'darkorange' | 'darkorchid' | 'darkred' | 'darksalmon' | 'darkseagreen'
      | 'darkslateblue' | 'darkslategray' | 'darkslategrey' | 'darkturquoise' | 'darkviolet'
      | 'deeppink' | 'deepskyblue' | 'dimgray' | 'dimgrey' | 'dodgerblue' | 'firebrick'
      | 'floralwhite' | 'forestgreen' | 'gainsboro' | 'ghostwhite' | 'gold' | 'goldenrod'
      | 'greenyellow' | 'grey' | 'honeydew' | 'hotpink' | 'indianred' | 'indigo' | 'ivory'
      | 'khaki' | 'lavender' | 'lavenderblush' | 'lawngreen' | 'lemonchiffon' | 'lightblue'
      | 'lightcoral' | 'lightcyan' | 'lightgoldenrodyellow' | 'lightgray' | 'lightgreen'
      | 'lightgrey' | 'lightpink' | 'lightsalmon' | 'lightseagreen' | 'lightskyblue'
      | 'lightslategray' | 'lightslategrey' | 'lightsteelblue' | 'lightyellow' | 'limegreen'
      | 'linen' | 'magenta' | 'mediumaquamarine' | 'mediumblue' | 'mediumorchid'
      | 'mediumpurple' | 'mediumseagreen' | 'mediumslateblue' | 'mediumspringgreen'
      | 'mediumturquoise' | 'mediumvioletred' | 'midnightblue' | 'mintcream' | 'mistyrose'
      | 'moccasin' | 'navajowhite' | 'oldlace' | 'olivedrab' | 'orangered' | 'orchid'
      | 'palegoldenrod' | 'palegreen' | 'paleturquoise' | 'palevioletred' | 'papayawhip'
      | 'peachpuff' | 'peru' | 'pink' | 'plum' | 'powderblue' | 'rosybrown' | 'royalblue'
      | 'saddlebrown' | 'salmon' | 'sandybrown' | 'seagreen' | 'seashell' | 'sienna'
      | 'skyblue' | 'slateblue' | 'slategray' | 'slategrey' | 'snow' | 'springgreen'
      | 'steelblue' | 'tan' | 'thistle' | 'tomato' | 'turquoise' | 'violet' | 'wheat'
      | 'whitesmoke' | 'yellowgreen' | 'rebeccapurple'
  ) => name,

  rgb: (r: number, g: number, b: number) => {
    return `rgb(${inRange(r, 0, 255)}, ${inRange(g, 0, 255)}, ${inRange(b, 0, 255)})`
  },
  
  rgba: (r: number, g: number, b: number, a: number) => {
    return `rgba(${inRange(r, 0, 255)}, ${inRange(g, 0, 255)}, ${inRange(b, 0, 255)}, ${inRange(a, 0, 1)})`
  },
  
  hsl: (h: number, s: number, l: number) => {
    return `hsl(${inRange(h, 0, 360)}, ${inRange(s, 0, 100)}%, ${inRange(l, 0, 100)}%)`
  },

  hsla: (h: number, s: number, l: number, a: number) => {
    return `hsla(${inRange(h, 0, 360)}, ${inRange(s, 0, 100)}%, ${inRange(l, 0, 100)}%, ${inRange(a, 0, 1)})`
  },

  gradient: (gradients: TWallpaperGradient[], angle: number = 180) => {
    let result = `linear-gradient(${angle}deg, `
    
    gradients.forEach((gradient, index) => {
      let { color, stop } = gradient
      result += `${color} ${stop}%${index + 1 === gradients.length ? '' : ', '}`
    })

    result += ')'
    return result
  }
}

export const options = {
  colors: [
    '#FFFFFF'
  ],
  image: {
    source: '',
    width: 25,
    height: 25,
  },
  pattern: {
    type: 'dot',
    options: {
      size: 30,
      scale: 1,
      angle: 0,
      x: 0,
      y: 0
    }
  },
  animate: {
    name: 'pulse',
    duration: 2,
    easing: 'ease-in-out',
    delay: 0,
    iteration: 'infinite',
    direction: 'alternate',
    fillMode: 'forwards'
  },
  fps: 30,
  onRender: (data: string) => {}
}
