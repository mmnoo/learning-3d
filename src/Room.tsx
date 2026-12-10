import { Clone, useGLTF } from "@react-three/drei";

const MODEL_DIRECTORY = "/kenney_furniture-kit/Models/GLTF%20format";
const WALL_URL = `${MODEL_DIRECTORY}/wall.glb`;
const FLOOR_URL = `${MODEL_DIRECTORY}/floorFull.glb`;

// Measured from the kit's models, in kit units. A wall tile is 1 wide and
// 1.29 tall with its pivot at the bottom-left, front face toward +z. A floor
// tile is 1 by 1, pivot at the back-left, 0.05 thick.
const WALL_HEIGHT = 1.29;
const FLOOR_THICKNESS = 0.05;

const ROOM_DEPTH = 10;

type RoomProps = {
  width: number;
  height: number;
};

const countUpTo = (count: number) =>
  Array.from({ length: count }, (_, index) => index);

// Tiles are scaled so a wall is exactly as tall as the screen. The room then
// gets as many whole tiles as it needs to cover the screen width and depth.
// It has a floor and three walls; the front is open and there is no ceiling.
export const Room = ({ width, height }: RoomProps) => {
  const wall = useGLTF(WALL_URL);
  const floor = useGLTF(FLOOR_URL);

  const tileSize = height / WALL_HEIGHT;
  const columns = Math.ceil(width / tileSize);
  const rows = Math.ceil(ROOM_DEPTH / tileSize);

  const floorY = -height / 2;
  const left = (-columns * tileSize) / 2;
  const right = (columns * tileSize) / 2;
  const back = (-rows * tileSize) / 2;
  const front = (rows * tileSize) / 2;

  return (
    <>
      {countUpTo(columns).flatMap((column) =>
        countUpTo(rows).map((row) => (
          <Clone
            key={`floor-${column}-${row}`}
            object={floor.scene}
            scale={tileSize}
            // Lowered by its thickness so the floor's top surface is at floorY
            position={[
              left + column * tileSize,
              floorY - FLOOR_THICKNESS * tileSize,
              back + (row + 1) * tileSize,
            ]}
          />
        )),
      )}

      {countUpTo(columns).map((column) => (
        <Clone
          key={`back-wall-${column}`}
          object={wall.scene}
          scale={tileSize}
          position={[left + column * tileSize, floorY, back]}
        />
      ))}

      {countUpTo(rows).map((row) => (
        <Clone
          key={`left-wall-${row}`}
          object={wall.scene}
          scale={tileSize}
          rotation={[0, Math.PI / 2, 0]}
          position={[left, floorY, front - row * tileSize]}
        />
      ))}

      {countUpTo(rows).map((row) => (
        <Clone
          key={`right-wall-${row}`}
          object={wall.scene}
          scale={tileSize}
          rotation={[0, -Math.PI / 2, 0]}
          position={[right, floorY, back + row * tileSize]}
        />
      ))}
    </>
  );
};
