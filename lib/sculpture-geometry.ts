import { Curve, TubeGeometry, Vector3 } from "three";

/** A closed trefoil with an elliptical section that twists along its spine. */
class RibbonCurve extends Curve<Vector3> {
  constructor() {
    super();
  }

  getPoint(t: number, target = new Vector3()) {
    const angle = t * Math.PI * 2;
    return target.set(
      (Math.sin(angle) + 2 * Math.sin(2 * angle)) * 0.62,
      (Math.cos(angle) - 2 * Math.cos(2 * angle)) * 0.62,
      -Math.sin(3 * angle) * 0.66,
    );
  }
}

export function createRibbonGeometry(segments = 240, sides = 24) {
  const curve = new RibbonCurve();
  const geometry = new TubeGeometry(curve, segments, 1, sides, true);
  const positions = geometry.attributes.position;
  const center = new Vector3();
  const vertex = new Vector3();

  for (let i = 0; i <= segments; i++) {
    // Duplicate the first ring exactly to keep the seam closed.
    const ring = i === segments ? 0 : i;
    const t = ring / segments;
    curve.getPointAt(t, center);
    const twist = t * Math.PI * 4;
    const width = 0.43 + Math.sin(t * Math.PI * 6) * 0.035;

    for (let j = 0; j <= sides; j++) {
      const angle = (j / sides) * Math.PI * 2;
      // Match TubeGeometry's winding so exterior faces remain front-facing.
      const wide = -Math.cos(angle) * width;
      const narrow = Math.sin(angle) * 0.19;
      const normalOffset = wide * Math.cos(twist) - narrow * Math.sin(twist);
      const binormalOffset = wide * Math.sin(twist) + narrow * Math.cos(twist);

      vertex.copy(center)
        .addScaledVector(geometry.normals[ring], normalOffset)
        .addScaledVector(geometry.binormals[ring], binormalOffset);
      positions.setXYZ(i * (sides + 1) + j, vertex.x, vertex.y, vertex.z);
    }
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();

  // TubeGeometry duplicates vertices at both seams. Share their normals so
  // reflections continue smoothly across the closed ribbon.
  const normals = geometry.attributes.normal;
  const average = new Vector3();
  const normal = new Vector3();
  const smooth = (indices: number[]) => {
    average.set(0, 0, 0);
    indices.forEach((index) => average.add(normal.fromBufferAttribute(normals, index)));
    average.normalize();
    indices.forEach((index) => normals.setXYZ(index, average.x, average.y, average.z));
  };
  const lastRing = segments * (sides + 1);
  for (let j = 1; j < sides; j++) smooth([j, lastRing + j]);
  for (let i = 1; i < segments; i++) {
    const start = i * (sides + 1);
    smooth([start, start + sides]);
  }
  smooth([0, sides, lastRing, lastRing + sides]);
  normals.needsUpdate = true;
  geometry.computeBoundingSphere();
  return geometry;
}
