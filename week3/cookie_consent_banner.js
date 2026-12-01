import {useState, useEffect, useRef} from 'react'
/**
 * Requirements
 * 1. Show the banner only if the user has not made a choice yet.
 * 2. Buttons: "Accept all", "Reject non-essential", "Customize" (analytics + marketing toggles).
 * 3. Remember the choice for 180 days. The SERVER must be able to read it too
 *    (SSR should not render analytics tags for users who rejected).
 * 4. Inject the analytics <script> ONLY after consent, never before.
 * 5. Accessible: role="dialog", keyboard reachable, focus moves into the banner.
 * 6. If the consent policy version changes, ask again.
 */
const POLICY_VERSION = 2;
const COOKIE_NAME = 'consent'
const Max_Age = 180 * 24 * 60 * 60
const SCRIPT_ID = "SCRIPT_ID"

function readCookie(name){
  if(typeof document === 'undefined') return null
  const row = document.cookie.split("; ").find(r=> r.startsWith(name+"="))
  
  return row ? row.slice(name.length+1): null
}

function getConsent() {
  // TODO: return { analytics, marketing, version } or null

  const raw = readCookie(COOKIE_NAME)
  if(!raw)return null
  try{
     const parsed = raw ? JSON.parse(decodeURIComponent(raw)) : null
     if(parsed.version !== POLICY_VERSION) return null

  return {
    analytics: !!parsed.analytics,
    marketing: !!parsed.marketing,
    version: parsed.version
  }

  }catch{
    return null
  }
 
}

function saveConsent({ analytics, marketing }) {
  const value = encodeURIComponent(JSON.stringify({analytics, marketing, version: POLICY_VERSION}))
  document.cookie = `${COOKIE_NAME}=${value}; Max-Age=${Max_Age}; Path=/; Secure; SameSite=Lax;  `
}

function loadAnalyticsIfAllowed() {
  // TODO: inject <script src="https://analytics.example.com/a.js"> only if allowed
  const consent = getConsent()
  if(!consent || !consent.analytics) return null
  if(document.getElementById(SCRIPT_ID)) return
  const s = document.createElement('script')
  s.id=SCRIPT_ID
  s.src="https://analytics.example.com/a.js"
  s.async=true
  document.head.appendChild(s)
}

function ConsentBanner() {
  const [customize, setCustomize] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [show, setShow] = useState(false)
const ref = useRef(null)
  useEffect(()=>{
    setShow(getConsent() === null)
    loadAnalyticsIfAllowed()
  },[])

  useEffect(() => {
    if (show) ref.current?.focus()       // move focus into the banner
  }, [show])

  function choose(choice){
  saveConsent(choice)
  setShow(false)
  loadAnalyticsIfAllowed()
}
 return (
  <>
 {show && 
 <div role="dialog" aria-label="Cookie preferences" tabIndex={-1} ref={ref}>
 <div>
   We use essential cookies to make the site work. With your permission, we also use analytics and marketing cookies.
  </div>
 
  {!customize && (
  <div>
    <button onClick={()=>choose({analytics: true, marketing: true})}>Accept All</button>
    <button onClick={()=>choose({analytics: false, marketing: false})}>Reject Non essential</button>
    <button onClick={()=>setCustomize(true)}>Customize</button>
  </div>
  )}
  {customize && 
  <div>
    <label><input type="checkbox" checked={analytics} onChange={(e)=> setAnalytics(e.target.checked)} />Analytics</label>
    <label><input type="checkbox" checked={marketing} onChange={(e)=> setMarketing(e.target.checked)} />Marketing</label>
     <button onClick={(e)=> choose({analytics, marketing})}>Save Choices</button>
  </div>}
  </div>
 
  
 }
  </>
 )
}

export default ConsentBanner