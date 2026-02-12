/**
 * bertui-continue
 * Sequence animations using bertui-animate classes
 * 
 * @example
 * import continue from 'bertui-continue';
 * 
 * continue({
 *   element: '.box',
 *   steps: [
 *     { animation: 'fadeIn' },
 *     { delay: 1000 },
 *     { animation: 'slideOutRight' }
 *   ],
 *   repeat: 3
 * }).play();
 */

import { Sequence } from './core/Sequence.js';

function continue_(config) {
  return new Sequence(config);
}

export default continue_;