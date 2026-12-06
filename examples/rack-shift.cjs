const M = require('../src/module/main.js');

const crate = M.Bodies.rectangle(0, 0, 40, 20);
const slide = M.Constraint.create({
  bodyA: crate,
  pointA: { x: 0, y: 0 },
  pointB: { x: 80, y: 0 },
  length: 80,
});
const pairA = M.Bodies.rectangle(0, 0, 10, 10);
const pairB = M.Bodies.rectangle(50, 0, 10, 10);
const pair = M.Constraint.create({
  bodyA: pairA,
  pointA: { x: 20, y: 0 },
  bodyB: pairB,
  pointB: { x: 0, y: 0 },
  length: 30,
});
const slideGroup = M.Composite.create();
M.Composite.add(slideGroup, [crate, slide, pairA, pairB, pair]);
M.Composite.translate(slideGroup, { x: 10, y: 4 });

const board = M.Bodies.rectangle(40, 0, 10, 10);
const turn = M.Constraint.create({
  pointA: { x: 10, y: 0 },
  bodyB: board,
  pointB: { x: 0, y: 0 },
  length: 30,
});
const keep = M.Constraint.create({
  bodyA: board,
  pointA: { x: 8, y: 0 },
  pointB: { x: 200, y: 0 },
  length: 100,
});
const turnGroup = M.Composite.create();
M.Composite.add(turnGroup, [board, turn, keep]);
M.Composite.rotate(turnGroup, Math.PI / 2, { x: 0, y: 0 });

const tile = M.Bodies.rectangle(0, 0, 10, 10);
function region(name, bounds, outside) {
  const n = M.Query.region([tile], bounds, outside).length;
  process.stdout.write(name + ' ' + n + '\n');
}

process.stdout.write('slide-x ' + crate.position.x.toFixed(1) + '\n');
process.stdout.write('slide-y ' + crate.position.y.toFixed(1) + '\n');
process.stdout.write('slide-peg-x ' + slide.pointB.x.toFixed(1) + '\n');
process.stdout.write('slide-peg-y ' + slide.pointB.y.toFixed(1) + '\n');
process.stdout.write('slide-len ' + M.Constraint.currentLength(slide).toFixed(3) + '\n');
process.stdout.write('pair-ax ' + pair.pointA.x.toFixed(1) + '\n');
process.stdout.write('pair-len ' + M.Constraint.currentLength(pair).toFixed(3) + '\n');
process.stdout.write('turn-x ' + board.position.x.toFixed(1) + '\n');
process.stdout.write('turn-y ' + board.position.y.toFixed(1) + '\n');
process.stdout.write('turn-peg-x ' + turn.pointA.x.toFixed(1) + '\n');
process.stdout.write('turn-peg-y ' + turn.pointA.y.toFixed(1) + '\n');
process.stdout.write('turn-len ' + M.Constraint.currentLength(turn).toFixed(3) + '\n');
process.stdout.write('keep-x ' + keep.pointA.x.toFixed(1) + '\n');
process.stdout.write('keep-y ' + keep.pointA.y.toFixed(1) + '\n');
region('clip', { min: { x: 0, y: -20 }, max: { x: 20, y: 20 } }, false);
region('cover', { min: { x: -20, y: -20 }, max: { x: 20, y: 20 } }, false);
region('far', { min: { x: 30, y: 30 }, max: { x: 40, y: 40 } }, false);
region('far-out', { min: { x: 30, y: 30 }, max: { x: 40, y: 40 } }, true);
region('clip-out', { min: { x: 0, y: -20 }, max: { x: 20, y: 20 } }, true);
