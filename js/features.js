import {editingTools} from './edit-delete.js';
import {priority} from './priority.js';
import {search} from './search.js';
import {filters} from './filters.js';
import {weekly} from './weekly-dashboard.js';
import {notes} from './notes.js';
import {subjects} from './subjects.js';

import {transfer} from './data-transfer.js';

export function install(ctx) {
  editingTools(ctx);
  priority(ctx);
  search(ctx);
  filters(ctx);
  weekly(ctx);
  notes(ctx);
  subjects(ctx);
  transfer(ctx);
}
