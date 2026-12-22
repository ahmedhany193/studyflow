import {editingTools} from './edit-delete.js';
import {priority} from './priority.js';
import {search} from './search.js';

export function install(ctx) {
  editingTools(ctx);
  priority(ctx);
  search(ctx);
}