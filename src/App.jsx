import { Canvas } from "@react-three/fiber";
import React from 'react'
import "./style.css"
import { OrbitControls } from "@react-three/drei";
import MacContainer from "./MacContainer";

function App() {
  return ( 
  <Canvas>
    <OrbitControls />
    <MacContainer />
  </Canvas>
  )
}

export default App