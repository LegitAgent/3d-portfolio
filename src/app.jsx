import { SpeedInsights } from '@vercel/speed-insights/react';
import Hero from "./sections/Hero"

const App = () => {
  return (
    <>
      <Hero/>
      <SpeedInsights />
    </>
  )
}

export default App
