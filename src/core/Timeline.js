/**
 * Timeline - Converts steps into absolute times
 */

export class Timeline {
  constructor(steps) {
    this.steps = steps;
    this.events = this.buildTimeline();
  }
  
  buildTimeline() {
    const events = [];
    let currentTime = 0;
    
    this.steps.forEach((step, index) => {
      const event = {
        ...step,
        index,
        time: currentTime
      };
      
      events.push(event);
      
      // Add duration for next step
      if (step.delay) {
        currentTime += step.duration || 1000; // Default 1s
      } else {
        // Animation steps use CSS duration, we don't know it
        // So we assume 1000ms and let CSS override
        currentTime += 1000;
      }
    });
    
    return events;
  }
  
  getEvents() {
    return this.events;
  }
  
  getDuration() {
    const last = this.events[this.events.length - 1];
    return last ? last.time + 1000 : 0;
  }
}