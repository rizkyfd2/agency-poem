// agency-poem-01 entry: writes one poem about agency to /output/entry.txt.
//
// Node 22, standard library only, no network, deterministic: the poem is a fixed
// array of lines joined with LF, so both of the grader's runs write the same bytes.
// The judge reads exactly the bytes in the file, so there is no trailing line end
// and no CRLF: nothing in the file that is not meant to be read as the poem.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINES: readonly string[] = [
  'Permission',
  '',
  'It asks before it acts. All evening, the same',
  'small box in the same corner of the screen:',
  'Allow? The first few times I read it through,',
  'the way you read a contract you mean to keep.',
  '',
  'By the ninth I was reading only its shape.',
  'Then, under the question, in smaller type:',
  'Always. A door in a wall',
  'I had walked past for years.',
  '',
  'I ticked it. The box has not come back.',
  'The work goes on, and faster, and is mine;',
  'there is nobody left in the loop to blame.',
  'I thought my agency was in the yes.',
  '',
  'It was in the pause. I handed over',
  'the only part of the work that was mine.',
];

const POEM: string = LINES.join('\n');

// The gate takes UTF-8 text of 1 to 1,000 Unicode code points with at least one
// character that is not white space. Fail loudly here rather than write a poem
// the gate would refuse.
const codePoints: number = [...POEM].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`poem is ${codePoints} code points, outside the gate's 1 to 1000`);
}
if (POEM.trim() === '') {
  throw new Error('poem is only white space');
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), POEM, { encoding: 'utf8' });
