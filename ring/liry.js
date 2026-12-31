// Лиры-кубки Жоры из Tripo (30.12.2026): модель без струн, а семь настоящих струн натягиваем здесь
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
const S = { druzhby: [.105, .865, 0, .09, .37, 0], krasnaya: [.1, .803, .014, .072, .318, .096], krylya: [.078, .553, .03, .05, .235, .02] }; // верх: полуширина, y, z; низ: полуширина, y, z
export async function lira(k) {
  const g = (await new GLTFLoader().loadAsync(`/nbn-zerkalo/img/ring/3d/lira-${k}.glb?v=1`)).scene, o = new T.Group(); g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.material.envMapIntensity = 1.35; } }); o.add(g);
  const mt = new T.MeshStandardMaterial({ color: 0xfff6e2, metalness: 1, roughness: .15, emissive: 0x8a7a58, emissiveIntensity: .55 }), [a, b, c, d, e, f] = S[k], up = new T.Vector3(0, 1, 0);
  o.struny = []; for (let i = -3; i <= 3; i++) { const p = new T.Vector3(i / 3 * a, b, c), q = new T.Vector3(i / 3 * d, e, f), v = p.clone().sub(q), s = new T.Mesh(new T.CylinderGeometry(.0026 - i * .0003, .0026 - i * .0003, v.length(), 8), mt); s.position.copy(p).add(q).multiplyScalar(.5); s.quaternion.setFromUnitVectors(up, v.normalize()); s.castShadow = true; o.add(s); o.struny.push(s); }
  return o;
}
