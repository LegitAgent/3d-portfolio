import * as THREE from 'three'

const HeroLights = () => {
  return (
    <>
      <spotLight
      position={[2, 5, 6]}
      intensity={100}
      angle={0.5}
      penumbra={0.5}
      color={"blue"}/>

      <spotLight
      position={[1, 4, 1]}
      intensity={30}
      angle={0.4}
      penumbra={1}
      color={"white"}/>

      <spotLight
      position={[0.2, 1.3, 1.5]}
      intensity={50}
      angle={0.1}
      penumbra={1}
      color={"white"}
      power={200}/>

      <primitive
      object={new THREE.RectAreaLight('#1C384D', 8, 6, 2)}
      position={[1, 3, 2]}
      intensity={15}
      rotation={[-Math.PI / 4, Math.PI / 4, 0]}/>
    </>
  )
}

export default HeroLights