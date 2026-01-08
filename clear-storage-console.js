// Copy and paste this into browser console (F12 > Console)

console.log('🧹 Clearing browser storage...');

// Clear localStorage
const localStorageKeys = Object.keys(localStorage);
localStorage.clear();
console.log(`✅ localStorage cleared (${localStorageKeys.length} items removed)`);

// Clear sessionStorage
const sessionStorageKeys = Object.keys(sessionStorage);
sessionStorage.clear();
console.log(`✅ sessionStorage cleared (${sessionStorageKeys.length} items removed)`);

// Clear cookies
const cookiesBefore = document.cookie.split(';').filter(c => c.trim()).length;
document.cookie.split(";").forEach(function(c) {
  document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
});
console.log(`✅ Cookies cleared (${cookiesBefore} cookies removed)`);

// Clear IndexedDB
if ('indexedDB' in window) {
  indexedDB.databases().then(databases => {
    const dbCount = databases.length;
    databases.forEach(db => {
      indexedDB.deleteDatabase(db.name);
    });
    console.log(`✅ IndexedDB cleared (${dbCount} databases removed)`);
  });
}

console.log('🎉 All browser storage cleared!');
