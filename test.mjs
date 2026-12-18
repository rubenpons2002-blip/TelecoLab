import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const model=html.split('<script id="model">')[1].split('</script>')[0];
const {simulate}=runInNewContext(model+';({simulate})');
for (const [mode,m,expected] of [['BPSK',2,0.07865],['QPSK',4,0.29214],['16-QAM',16,0.74096]]) {
  const {points,errors}=simulate(mode,0,42,100000);
  assert.equal(points.length,m);
  assert.ok(Math.abs(points.reduce((sum,[x,y])=>sum+x*x+y*y,0)/m-1)<1e-10);
  assert.ok(Math.abs(errors/100000-expected)<0.008);
  assert.equal(simulate(mode,40,42).errors,0);
  console.log(mode,errors/100000,'OK');
}
