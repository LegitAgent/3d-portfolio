import Hero from "./sections/Hero"
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react"

const App = () => {
  return (
    <>
      <Hero/>
      <Analytics/>
      <SpeedInsights/>
    </>
  )
}

export default App
