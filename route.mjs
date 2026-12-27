// Distances are in meters. Lane 0 is left, lane 2 is right.
export const route = {
  name: 'Terminal Pagi → Kebun Kota',
  length: 760,
  timeLimit: 27,
  speed: 32,
  objects: [
    { at: 100, lane: 1, type: 'traffic' },
    { at: 150, lane: 0, type: 'bonus' },
    { at: 210, lane: 2, type: 'traffic' },
    { at: 270, lane: 0, type: 'traffic' },
    { at: 275, lane: 1, type: 'traffic' },
    { at: 330, lane: 2, type: 'bonus' },
    { at: 400, lane: 2, type: 'traffic' },
    { at: 420, lane: 1, type: 'traffic' },
    { at: 485, lane: 0, type: 'bonus' },
    { at: 535, lane: 0, type: 'traffic' },
    { at: 565, lane: 1, type: 'traffic' },
    { at: 635, lane: 2, type: 'traffic' },
    { at: 675, lane: 1, type: 'bonus' }
  ]
};
