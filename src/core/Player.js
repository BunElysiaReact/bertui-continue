/**
 * Player - Handles timing and step execution
 */

export class Player {
  constructor({ timeline, onStep, onComplete }) {
    this.timeline = timeline;
    this.onStep = onStep;
    this.onComplete = onComplete;
    
    this.events = timeline.getEvents();
    this.duration = timeline.getDuration();
    
    this.timeouts = [];
    this.paused = false;
    this.pauseTime = 0;
    this.startTime = 0;
  }
  
  start() {
    this.startTime = performance.now();
    this.scheduleEvents();
  }
  
  scheduleEvents() {
    // Clear any existing timeouts
    this.clearTimeouts();
    
    // Schedule each event
    this.events.forEach(event => {
      const timeout = setTimeout(() => {
        if (!this.paused) {
          this.onStep(event, event.time);
        }
      }, event.time);
      
      this.timeouts.push(timeout);
    });
    
    // Schedule completion
    const completeTimeout = setTimeout(() => {
      if (!this.paused) {
        this.onComplete();
      }
    }, this.duration);
    
    this.timeouts.push(completeTimeout);
  }
  
  pause() {
    this.paused = true;
    this.pauseTime = performance.now() - this.startTime;
    this.clearTimeouts();
  }
  
  resume() {
    this.paused = false;
    this.startTime = performance.now() - this.pauseTime;
    
    // Reschedule remaining events
    this.events.forEach(event => {
      const remainingTime = Math.max(0, event.time - this.pauseTime);
      
      if (remainingTime > 0) {
        const timeout = setTimeout(() => {
          if (!this.paused) {
            this.onStep(event, event.time);
          }
        }, remainingTime);
        
        this.timeouts.push(timeout);
      }
    });
    
    // Reschedule completion
    const remainingDuration = Math.max(0, this.duration - this.pauseTime);
    const completeTimeout = setTimeout(() => {
      if (!this.paused) {
        this.onComplete();
      }
    }, remainingDuration);
    
    this.timeouts.push(completeTimeout);
  }
  
  stop() {
    this.clearTimeouts();
    this.paused = false;
    this.pauseTime = 0;
  }
  
  clearTimeouts() {
    this.timeouts.forEach(clearTimeout);
    this.timeouts = [];
  }
}