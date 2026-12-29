/**
 * @param {{ onLogout: () => void, onLogin: (user) => void }} handlers
 */
function createAuthSync({ onLogout, onLogin }) {
const channel = new BroadcastChannel('auth')
  channel.onmessage = (e)=>{
    if(e.data.type === 'login'){ onLogin(e.data.user)}
    if(e.data.type === 'logout'){ onLogout()}
  }
  return {
    logout() {
        channel.postMessage({type: 'logout'})
        onLogout()
    },
    login(user) {
        channel.postMessage({type: 'login', user})
        onLogin(user)
    },
    destroy() {
        channel.close()
    },
  };
}

// Usage in React
useEffect(() => {
  const auth = createAuthSync({
    onLogout: () => navigate("/login"),
    onLogin: (user) => setUser(user),
  });
  return () => auth.destroy();
}, []);

// Test: open 2 tabs → click "Logout" in Tab A → Tab B goes to /login.