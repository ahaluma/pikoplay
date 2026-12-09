// All state models, one file per station.
import brook from './brook.js';
import crossroads from './crossroads.js';
import picnic from './picnic.js';
import playground from './playground.js';
import pond from './pond.js';
import home from './home.js';
import treehouse from './treehouse.js';

export default [...pond, ...crossroads, ...picnic, ...brook, ...playground, ...home, ...treehouse];
