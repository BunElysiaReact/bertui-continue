/**
 * Sequence class - Manages animation timeline
 */

import { Player } from './Player.js';
import { Timeline } from './Timeline.js';
import { normalizeElements, addClass, removeClass } from '../utils/dom.js';

export class Sequence {
  constructor(config) {
      // Check if bertui-animate is installed
  if (typeof window !== 'undefined') {
    const hasBertuiAnimate = document.querySelector('link[href*="bertui-animate"]') || 
                            document.querySelector('style[data-bertui-animate]');
    
    if (!hasBertuiAnimate) {
      console.error(
        '%c❌ bertui-continue requires bertui-animate\n' +
        '📦 Run: bun add bertui-animate\n' +
        '🔗 https://www.npmjs.com/package/bertui-animate',
        'color: #ef4444; font-size: 14px; font-weight: bold;'
      );
      
      throw new Error('bertui-continue requires bertui-animate to be installed');
    }
  }
    // Required
    this.element = config.element;
    this.steps = config.steps || [];
    
    // Optional
    this.repeat = config.repeat || 1;
    this.onStart = config.onStart || (() => {});
    this.onComplete = config.onComplete || (() => {});
    this.onRepeat = config.onRepeat || (() => {});
    
    // State
    this.elements = normalizeElements(this.element);
    this.timeline = new Timeline(this.steps);
    this.player = null;
    this.currentRepeat = 0;
    
    // Validate
    if (!this.elements.length) {
      throw new Error(`bertui-continue: No elements found for selector "${this.element}"`);
    }
    
    if (!this.steps.length) {
      throw new Error('bertui-continue: Steps array cannot be empty');
    }
  }
  
  // Start the sequence
  play() {
    if (this.player) {
      this.player.resume();
      return this;
    }
    
    this.currentRepeat = 0;
    this.onStart();
    
    this.player = new Player({
      timeline: this.timeline,
      onStep: (step, time) => this.applyStep(step, time),
      onComplete: () => this.handleComplete()
    });
    
    this.player.start();
    return this;
  }
  
  // Pause at current position
  pause() {
    if (this.player) {
      this.player.pause();
    }
    return this;
  }
  
  // Resume from pause
  resume() {
    if (this.player) {
      this.player.resume();
    }
    return this;
  }
  
  // Stop and reset
  stop() {
    if (this.player) {
      this.player.stop();
      this.player = null;
    }
    
    // Remove all animation classes
    this.elements.forEach(el => {
      this.steps.forEach(step => {
        if (step.animation) {
          removeClass(el, `bertui-${step.animation}`);
        }
      });
    });
    
    this.currentRepeat = 0;
    return this;
  }
  
  // Apply a single step to elements
  applyStep(step, time) {
    if (step.animation) {
      // Determine which elements get this animation
      let targets = this.elements;
      
      if (step.target) {
        targets = normalizeElements(step.target);
      }
      
      // Remove previous animations from these elements
      // (to prevent conflicts)
      targets.forEach(el => {
        // Remove ALL animation classes (simple approach)
        // In production, we'd be smarter about this
        const classes = el.className.split(' ');
        classes.forEach(c => {
          if (c.startsWith('bertui-')) {
            removeClass(el, c);
          }
        });
      });
      
      // Add the new animation class
      targets.forEach(el => {
        addClass(el, `bertui-${step.animation}`);
        addClass(el, 'bertui-animated'); // Required by bertui-animate
      });
    }
    
    // Delay steps do nothing - just wait
  }
  
  // Handle sequence completion or repeat
  handleComplete() {
    this.currentRepeat++;
    
    if (this.repeat === Infinity || this.currentRepeat < this.repeat) {
      // Repeat the sequence
      this.onRepeat(this.currentRepeat);
      
      // Reset all elements
      this.elements.forEach(el => {
        this.steps.forEach(step => {
          if (step.animation) {
            removeClass(el, `bertui-${step.animation}`);
            removeClass(el, 'bertui-animated');
          }
        });
      });
      
      // Start again
      this.player.start();
    } else {
      // Complete
      this.onComplete();
      this.player = null;
    }
  }
}