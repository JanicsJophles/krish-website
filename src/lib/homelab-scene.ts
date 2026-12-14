export type Vec3 = [number, number, number];
export type LabView = 'network' | 'austin' | 'san-antonio';
export type Material = 'floor' | 'wall' | 'metal' | 'screen' | 'leaf' | 'wood';
export interface Voxel { center: Vec3; size: Vec3; material: Material }
export const labCenters: Record<Exclude<LabView, 'network'>, Vec3> = {
  'san-antonio': [-4.1, 0, 1.1],
  austin: [4.1, 0, -1.1],
};

/** A stylized cutaway, built from blocks; city positions are schematic, not coordinates. */
export function createHomelabScene(): Voxel[] {
  const scene: Voxel[] = [];
  const box = (origin: Vec3, x: number, y: number, z: number, w: number, h: number, d: number, material: Material) => {
    scene.push({ center: [origin[0] + x, y + h / 2, origin[2] + z], size: [w, h, d], material });
  };
  const plant = (origin: Vec3, x: number, y: number, z: number) => {
    box(origin, x, y, z, .3, .3, .3, 'wood');
    box(origin, x, y + .3, z, .07, .6, .07, 'wood');
    [[0,.7,0],[-.2,.55,.05],[.2,.8,0],[.08,1,-.07],[-.16,.92,.1]].forEach(([dx,dy,dz]) => box(origin,x+dx,y+dy,z+dz,.3,.22,.25,'leaf'));
  };
  const rack = (origin: Vec3, x: number, z: number, height: number) => {
    box(origin,x,.04,z,.95,.13,.72,'metal');
    for (const side of [-.43,.43]) box(origin,x+side,.1,z,.07,height,.72,'metal');
    for (let row=0;row<5;row++) {
      box(origin,x,.22+row*(height-.2)/5,z,.8,.18,.64,'metal');
      box(origin,x-.24,.28+row*(height-.2)/5,z+.331,.06,.04,.02,'screen');
      box(origin,x+.12,.27+row*(height-.2)/5,z+.331,.36,.025,.02,'screen');
    }
    box(origin,x,height+.08,z,.97,.09,.74,'wood');
  };
  for (const [name,origin] of Object.entries(labCenters)) {
    for(let x=-2;x<=1;x++) for(let z=-1;z<=1;z++) box(origin,x+.5,-.3,z,1,.3,1,'floor');
    box(origin,0,0,-1.48,4,2.55,.09,'wall');
    box(origin,-1.98,0,0,.09,2.55,3,'wall');
    // Pixel-stepped terrain beneath each floating room.
    box(origin,0,-.55,0,3.65,.25,2.7,'metal');
    box(origin,.18,-.75,-.12,2.95,.2,2.2,'floor');
    if(name==='austin') {
      // Desk, dual displays, keyboard, and an open-frame PC.
      box(origin,-.3,.82,-.68,2.25,.12,.85,'wood');
      for(const x of [-1.3,.65]) box(origin,x,0,-.68,.1,.84,.65,'metal');
      box(origin,-.62,.94,-.88,.1,.28,.1,'metal');
      box(origin,-.62,1.13,-.92,1.15,.73,.09,'metal');
      box(origin,-.62,1.18,-.858,1.01,.6,.025,'screen');
      box(origin,.2,1.04,-.77,.43,.86,.08,'metal');
      box(origin,.2,1.1,-.713,.35,.72,.025,'screen');
      box(origin,-.55,.96,-.38,.67,.055,.24,'screen');
      box(origin,.02,.96,-.35,.16,.055,.19,'metal');
      // Chair silhouette, seat, back and five-point base.
      box(origin,-.55,.42,.43,.65,.12,.57,'metal');
      box(origin,-.55,.56,.7,.66,.7,.09,'wall');
      box(origin,-.55,.08,.43,.08,.36,.08,'metal');
      box(origin,-.55,.05,.43,.78,.05,.12,'metal');
      box(origin,-.55,.05,.43,.12,.05,.7,'metal');
      rack(origin,1.25,.13,1.12);
      plant(origin,1.3,1.24,.13);
      // Shelves, wall art, and a trailing plant from the reference room.
      box(origin,.65,1.9,-1.2,1.8,.08,.4,'wood');
      plant(origin,1.15,1.98,-1.2);
      for(let i=0;i<5;i++) box(origin,1.4,1.7-i*.24,-1.11,.15,.16,.14,'leaf');
      box(origin,-.8,1.99,-1.41,.78,.47,.045,'screen');
      for(let i=0;i<4;i++) box(origin,.05+i*.12,1.98,-1.2,.07,.25+(i%2)*.12,.2,'wall');
    } else {
      // House-shaped cutaway with the servers exposed at the front.
      for(let step=0;step<5;step++) {
        const height=2.55+step*.14;
        const width=4.18-step*.66;
        box(origin,0,height,-1.31,width,.14,.45,'wood');
      }
      rack(origin,-.9,-.25,1.8);
      rack(origin,.55,-.25,1.8);
      box(origin,1.35,0,.75,.55,.8,.5,'metal');
      plant(origin,-1.5,0,.9);
      // Window and a patch-panel shelf.
      box(origin,.4,2.05,-1.39,1.3,.34,.04,'screen');
      box(origin,1.15,1.82,-1.22,.75,.08,.4,'wood');
    }
  }
  return scene;
}

export const labDetails = {
  network: { title: 'Three labs. Two cities.', subtitle: 'A little world behind the things I build.', description: 'Two homelabs in San Antonio and one in Austin, shown as two city scenes. Pick a city to move closer; drag the scene to look around.', services: ['San Antonio / Project FADE', 'Austin / Project ATLAS'] },
  austin: { title: 'Austin', subtitle: 'Project ATLAS / where this site lives', description: 'A desk, a small rack, and plenty of experiments. Project ATLAS hosts this portfolio and a worker. The room is a block-built interpretation of my setup.', services: ['Portfolio', 'ATLAS worker', 'Proxmox'] },
  'san-antonio': { title: 'San Antonio', subtitle: 'Project FADE / the home lab', description: 'Two homelabs call San Antonio home. Project FADE runs RackMind, Brain services, development runners, and media services. This cutaway represents the city’s labs.', services: ['RackMind', 'Brain', 'Development runners', 'Media'] },
};
