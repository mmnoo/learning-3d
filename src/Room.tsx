import { BackSide } from "three";

const ROOM_DEPTH = 10;

type RoomProps = {
  width: number;
  height: number;
};

export const Room = ({ width, height }: RoomProps) => {
  const floorY = -height / 2;

  return (
    <>
      {/* Walls and ceiling: a box seen from the inside */}
      <mesh>
        <boxGeometry args={[width, height, ROOM_DEPTH]} />
        <meshStandardMaterial color="#d8c8b0" side={BackSide} />
      </mesh>

      {/* Floor: sits just above the box bottom to avoid z-fighting */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, floorY + 0.01, 0]}>
        <planeGeometry args={[width, ROOM_DEPTH]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>
    </>
  );
};
