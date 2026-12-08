// All state models, one file per station.
import crossroads from './crossroads.js';
import picnic from './picnic.js';
import pond from './pond.js';

export default [...pond, ...crossroads, ...picnic];
