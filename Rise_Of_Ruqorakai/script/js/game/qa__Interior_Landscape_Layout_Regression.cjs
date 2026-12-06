/* Run from any directory: node script/js/game/qa__Interior_Landscape_Layout_Regression.cjs */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');

const css=fs.readFileSync(path.join(__dirname,'../../../style/atlas/azara-interiors.css'),'utf8');
assert.match(css,/@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-height:\s*900px\)/,'short landscape screens receive an interior-panel layout');
assert.match(css,/right:\s*calc\(220px\s*\+\s*env\(safe-area-inset-right,\s*0px\)\)/,'the landscape offer panel reserves the desktop/tablet steering column');
assert.match(css,/width:\s*min\(490px,\s*calc\(100vw\s*-\s*236px/,'wide landscape panels stay bounded by viewport width');
assert.match(css,/@media\s*\(orientation:\s*landscape\)\s*and\s*\(max-width:\s*700px\)/,'narrow rotated phones receive a dedicated responsive rule');
assert.match(css,/right:\s*calc\(168px\s*\+\s*env\(safe-area-inset-right,\s*0px\)\)/,'narrow landscape leaves the 154px steering pad clear');
assert.match(css,/max-height:\s*calc\(100dvh\s*-\s*73px/,'the narrow landscape offers remain scrollable within the visible height');
console.log('PASS: landscape service panel reserves steering-control space, respects safe areas, and bounds narrow-screen height');
