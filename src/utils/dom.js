/**
 * DOM utilities
 */

export function normalizeElements(selector) {
  if (typeof selector === 'string') {
    return Array.from(document.querySelectorAll(selector));
  }
  
  if (selector instanceof Element) {
    return [selector];
  }
  
  if (Array.isArray(selector)) {
    return selector.flatMap(s => normalizeElements(s));
  }
  
  return [];
}

export function addClass(element, className) {
  if (element && element.classList) {
    element.classList.add(className);
  }
}

export function removeClass(element, className) {
  if (element && element.classList) {
    element.classList.remove(className);
  }
}

export function hasClass(element, className) {
  if (element && element.classList) {
    return element.classList.contains(className);
  }
  return false;
}