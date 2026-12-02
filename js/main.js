import { setupForm } from "./form.js";
import { setupTaskStatus } from "./task-status.js";
import { renderTaskList } from "./task-list.js";
import { renderDashboard } from "./dashboard.js";

function refreshScreen() {
  renderTaskList();
  renderDashboard();
}

setupForm(refreshScreen);
setupTaskStatus(refreshScreen);
refreshScreen();
