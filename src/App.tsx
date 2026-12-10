import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Catalog } from "./Catalog/Catalog";
import { Layout } from "./Layout/Layout";
import { Room } from "./Room";

const CAMERA_Z = 4;

// The room's width and height follow the visible size of the screen at the
// middle of the room (the origin), so they update whenever the window resizes.
const Scene = () => {
  const viewport = useThree((state) => state.viewport);

  return (
    <>
      <ambientLight intensity={1} />
      <pointLight position={[0, 2, 0]} intensity={30} />
      <Room width={viewport.width} height={viewport.height} />
    </>
  );
};

export const App = () => {
  return (
    <Layout sidebar={<Catalog />}>
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, CAMERA_Z], fov: 70 }}>
          <OrbitControls />
          <Scene />
        </Canvas>
      </div>
    </Layout>
  );
};
