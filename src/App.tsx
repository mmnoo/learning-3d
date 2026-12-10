import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Room } from "./Room";

const CAMERA_Z = 4;

type TableProps = {
  floorY: number;
};

const Table = ({ floorY }: TableProps) => {
  const legPositions: [number, number, number][] = [
    [-0.9, 0.5, -0.5],
    [0.9, 0.5, -0.5],
    [-0.9, 0.5, 0.5],
    [0.9, 0.5, 0.5],
  ];

  return (
    <group position={[0, floorY, -2]}>
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[2.2, 0.1, 1.4]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
      {legPositions.map((position) => (
        <mesh key={position.join(",")} position={position}>
          <boxGeometry args={[0.1, 1, 0.1]} />
          <meshStandardMaterial color="#5c3a1e" />
        </mesh>
      ))}
      {/* Something on the table */}
      <mesh position={[0, 1.4, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="tomato" />
      </mesh>
    </group>
  );
};

// The room's width and height follow the visible size of the screen at the
// middle of the room (the origin), so they update whenever the window resizes.
const Scene = () => {
  const viewport = useThree((state) => state.viewport);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 2, 0]} intensity={30} />
      <Room width={viewport.width} height={viewport.height} />
      <Table floorY={-viewport.height / 2} />
    </>
  );
};

export const App = () => {
  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [0, 0, CAMERA_Z], fov: 70 }}>
        <OrbitControls />
        <Scene />
      </Canvas>
    </div>
  );
};
