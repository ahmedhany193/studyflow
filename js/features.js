import {editingTools} from './edit-delete.js';
import {priority} from './priority.js';
import {priority} from './search.js';

export function install(ctx) {
  editingTools(ctx);
  priority(ctx);
  weekly(ctx);
}