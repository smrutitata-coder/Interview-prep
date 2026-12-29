const myLocalStorage = {
  /**
   * @param {string} key
   * @param {any} value
   * @param {number} [maxAge] - ms; omit for "never expires"
   */
  setItem(key, value, maxAge) {
    const expiresAt = maxAge ? maxAge + Date.now() : null
    localStorage.setItem(key, JSON.stringify({ value, expiresAt}))
  },
  getItem(key) {
    const raw = localStorage.getItem(key)
    if(raw === null) return null
    let data
    try{
        data = JSON.parse(raw)
    }catch{
        return null
    }
     if(data.expiresAt && Date.now() > maxAge){
            localStorage.removeItem(key)
    }


    return data.value
  },
  removeItem(key) {
    localStorage.removeItem(key)
  },
};

// --- Test Cases ---
myLocalStorage.setItem("searchResults", { query: "biryani", ids: [1, 2, 3] }, 1000);
myLocalStorage.setItem("theme", "dark"); // never expires

console.log(myLocalStorage.getItem("searchResults")); // { query: "biryani", ids: [1, 2, 3] }

setTimeout(() => {
  console.log(myLocalStorage.getItem("searchResults")); // null (and the key is removed)
  console.log(myLocalStorage.getItem("theme"));         // "dark"
}, 1500);

localStorage.setItem("legacy", "not-json");
console.log(myLocalStorage.getItem("legacy")); // must NOT throw
