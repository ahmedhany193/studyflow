import {editingTools} from './edit-delete.js';
import {priority} from './priority.js';

export function install(ctx) {
  editingTools(ctx);
  priority(ctx);
}