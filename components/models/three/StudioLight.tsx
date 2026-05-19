import { Environment, Lightformer, SpotLight } from '@react-three/drei'
import React from 'react'

const StudioLight = () => {
  return (
    <group name='lights'>
      <Environment resolution={256}>
         <group>
          <Lightformer 
           form="rect"
           intensity={10}
           position={[-10, 5, -5]}
           scale={10}
           rotation-y={Math.PI / 2}
          />
          <Lightformer 
           form="rect"
           intensity={10}
           position={[10, 0, 1]}
           scale={10}
           rotation-y={Math.PI / 2}
          />
         </group>
         <SpotLight 
         angle={0.15}
         decay={0}
         intensity={Math.PI * 0.2}
         position={[-2, 10, 5]}
         />
         <SpotLight 
         angle={0.15}
         decay={0}
         intensity={Math.PI * 0.2}
         position={[0, 15, 5]}
         />
         <SpotLight 
         angle={0.15}
         decay={0.1}
         intensity={Math.PI * 0.3}
         position={[0, -25, 10]}
         />
      </Environment>
    </group>
  )
}

export default StudioLight
