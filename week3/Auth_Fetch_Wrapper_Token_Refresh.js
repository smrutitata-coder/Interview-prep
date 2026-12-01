/**
 * @param {{ fetchImpl: typeof fetch, onLogout: () => void, refreshUrl?: string }} config
 */
function createAuthFetch({ fetchImpl = fetch, onLogout, refreshUrl = "/auth/refresh" }) {
    let refreshPromise = null
    async function refreshOnce(){
        try{
             if(!refreshPromise){
             refreshPromise = fetchImpl(refreshUrl, options={}).then(res=>{
                if(!res.ok){
                    console.log("Failed to refresh")
                }
             })

        }
        }catch(err){
            onLogout()
            throw err
        }
       
    }
  // TODO: Your implementation
  return async function authFetch(url, options = {}) {
        const res = await fetchImpl(url, options)
        if(res.status !== 401){
            return res
        }
        await refreshOnce()
        return fetchImpl(url, options)
  };
}

// --- Mock server for testing ---
let accessCookie = "expired"; // pretend this is the HttpOnly cookie
let refreshCalls = 0;

const mockFetch = (url) =>
  new Promise((resolve) => {
    setTimeout(() => {
      if (url === "/auth/refresh") {
        refreshCalls++;
        accessCookie = "fresh"; // server responds with Set-Cookie
        return resolve({ ok: true, status: 200 });
      }
      resolve(
        accessCookie === "fresh"
          ? { ok: true, status: 200, json: async () => ({ url }) }
          : { ok: false, status: 401 }
      );
    }, 100);
  });

const authFetch = createAuthFetch({
  fetchImpl: mockFetch,
  onLogout: () => console.log("Logged out → redirect to /login"),
});

// 3 parallel requests, all get 401 first
Promise.all([
  authFetch("/api/profile"),
  authFetch("/api/orders"),
  authFetch("/api/cart"),
]).then(() => console.log("Refresh calls:", refreshCalls)); // Expected: 1