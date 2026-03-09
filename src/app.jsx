import Hero from "./sections/Hero"
import { Analytics } from "@vercel/analytics/react"

const App = () => {
  return (
    <>
      <Hero/>
      <Analytics />
    </>
  )
}

export default App
