'use client'

import { Canvas, useLoader } from '@react-three/fiber'

import { OrbitControls } from '@react-three/drei'

import { STLLoader } from 'three-stdlib'

function STLModel({
  url
}: {
  url: string
}) {

  const geometry = useLoader(
    STLLoader,
    url
  )

  geometry.center()

  geometry.computeVertexNormals()

  return (

    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
    >

      <meshStandardMaterial
        color='orange'
      />

    </mesh>
  )
}

export default function Viewer({

  stlUrl

}: {

  stlUrl: string

}) {

  return (

    <div className='h-[500px] bg-white rounded-2xl mt-8 overflow-hidden'>

      <Canvas camera={{ position:[120,120,120], fov:45 }}>

        <ambientLight intensity={0.7} />

        <directionalLight
          position={[100,100,100]}
        />

        <STLModel url={stlUrl} />

        <OrbitControls />

        <gridHelper args={[300,30]} />

        <axesHelper args={[100]} />

      </Canvas>

    </div>
  )
}