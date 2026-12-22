import {useEffect,useRef} from 'react'
import './site.css'

const destinations = [
  { name:"Executive briefing", href:"/agentbank-executive-visuals.html",
    description:"See why banks need a place in AI ecosystems.",
    icon:"M4 19V5m0 14h16M7 14l4-4 3 2 6-7m-5 0h5v5" },
  { name:"Architecture", href:"#arch",
    description:"Trace a request from an assistant to the bank.",
    icon:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    pages:{arch:"System design",channel:"Agent channel",exhibits:"Technical exhibits"} },
  { name:"Interactive demo", href:"#usecase",
    description:"Follow a savings transfer step by step with sample data.",
    icon:"M9 7l8 5-8 5z M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0" ,
    pages:{usecase:"Savings walkthrough",builds:"Agent recipes"} },
  { name:"Developer tools", href:"#services",
    description:"Explore the APIs, try a request or connect an agent.",
    icon:"M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
    pages:{services:"Services & APIs",mcp:"MCP server",sdk:"SDK"} }
]

function group(page){
 return destinations.find(item=>Object.hasOwn(item.pages||{},page))
}

export function route(){
 const key=location.hash.slice(1)
 if(key==="agent")return "channel"
 return group(key)&&key!=="exhibits"?key:"home"
}

function Wordmark(){
 return <a className="wordmark" href="#top" aria-label="agentBANK home">agent<span>BANK</span></a>
}

export function SiteNav({page,onConsole,onObserve}){
 const current=group(page)
 const menu=useRef(null)
 useEffect(()=>{
   if(menu.current)menu.current.open=false
   document.title=current?current.pages[page]+" · agentBANK":"agentBANK · Banking through AI assistants"
 },[page,current])
 const links=destinations.map(item=><a key={item.href} href={item.href} aria-current={item===current?"location":undefined}>{item.name}</a>)
 return <>
 <header className="mast">
  <div className="frame">
   <Wordmark/>
   {current?<><nav className="global" aria-label="Main">{links}</nav>
   <details ref={menu} className="compact" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false}} onKeyDown={e=>{if(e.key==="Escape"){menu.current.open=false;menu.current.querySelector("summary").focus()}}}>
    <summary>Explore</summary>
    <nav aria-label="Main" onClick={()=>menu.current.open=false}><a href="#top">Home</a>{links}</nav>
   </details></>:<a href="https://github.com/watsongm/agentbank">GitHub ↗︎</a>}
  </div>
 </header>
 {current&&<nav className="local" aria-label={current.name}>
   <div className="frame">
    <a href="#top" className="home-link">← Home</a>
    {Object.entries(current.pages).map(([id,title])=><a key={id} href={id==="exhibits"?"/agentbank-technical-briefing.html":"#"+id} aria-current={page===id?"page":undefined}>{title}</a>)}
    {current.href==="#services"&&<><button onClick={onConsole}>API console</button><button onClick={onObserve}>Observability</button></>}
   </div>
 </nav>}
 </>
}

function Connection(){
 return <svg className="connection" viewBox="0 0 450 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <defs><pattern id="dots" width="11" height="11" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".9" stroke="none" fill="#b2cec4"/></pattern></defs>
  <rect width="450" height="120" fill="url(#dots)" stroke="none"/>
  <g strokeWidth="1.5">
   <path d="M75 60H373"/><path d="M75 46c66 0 57-27 96-27s44 41 82 41 44 31 80 31h40" stroke="#7ab9a6"/>
   <path d="M75 76h50c56 0 56-16 100-16s47-35 88-35h60" stroke="#7ab9a6"/>
  </g>
  <rect x="8" y="28" width="74" height="61" rx="18" fill="#ddf3ea"/>
  <path d="M29 45h32v21H44l-9 8v-8h-6zM37 53h16m-16 6h10"/>
  <circle cx="224" cy="60" r="26" fill="#092e38" stroke="none"/>
  <path d="M224 44l13 5v9q0 10-13 18-13-8-13-18v-9zM218 59l4 4 8-9" stroke="#91efd4"/>
  <rect x="366" y="28" width="74" height="61" rx="18" fill="#ffe2bf"/>
  <path d="M384 53l19-11 19 11zM388 58v13m10-13v13m10-13v13m10-13v13m-35 5h40"/>
  <g fill="#00685d" stroke="none"><circle cx="132" cy="60" r="4"/><circle cx="307" cy="60" r="4"/></g>
 </svg>
}

export function Home(){
 return <div className="landing frame">
  <div className="intro">
   <div className="eyeline">Banking reference platform</div>
   <h1>Banking through <em>AI assistants.</em></h1>
   <p>agentBANK shows how banks can offer services inside the assistants people already use. Customers choose what to share. The bank checks each request and records the result.</p>
   <Connection/>
  </div>
  <nav className="routes" aria-label="Explore agentBANK">
   <h2>Where would you like to start?</h2>
   {destinations.map(item=><a key={item.href} href={item.href}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.icon}/></svg>
    <span><strong>{item.name}</strong>{item.description}</span>
    <span aria-hidden="true">→</span>
   </a>)}
  </nav>
 </div>
}

export function SiteFooter(){
 return <footer className="frame base">
 <span>Reference implementation · No real funds</span>
 <details>
  <summary>Standards &amp; documentation</summary>
  <nav aria-label="Reference documents">
  <a href="https://github.com/watsongm/agentbank">GitHub repository</a>
  <a href="https://github.com/watsongm/agentbank/blob/main/openapi.yaml">OpenAPI specification</a>
  <a href="https://standards.openbanking.org.uk/api-specifications/">Open Banking</a>
  <a href="https://bian.org/servicelandscape/">BIAN</a>
  <a href="https://openid.net/specs/fapi-security-profile-2_0-final.html">FAPI 2.0</a>
  <a href="https://www.iso20022.org/">ISO 20022</a>
  </nav>
 </details></footer>
}
export const keyboardAction = {
  role: "button",
  tabIndex: 0,
  onKeyDown(e) {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault()
      e.currentTarget.click()
    }
  }
}
