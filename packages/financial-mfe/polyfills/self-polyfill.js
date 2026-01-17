// Polyfill for 'self' in Node.js/server environment
if (typeof global !== 'undefined' && typeof self === 'undefined') {
  global.self = global;
}
