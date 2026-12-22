import { setupTaskStatus } from './task-status.js';
import { setupForm } from './form.js';
import { projectUrl, publishableKey } from './config.js';
import { database, parseLegacy } from './database.js';
import { setTasks } from './storage.js';
import { renderDashboard } from './dashboard.js';
import { planner } from './planner.js';

const $ = id => document.getElementById(id);
const message = text => { $('notice').textContent = text; };
let db, current, generation = 0;
const ctx=planner(run,save);
function render(rows,subjects) {
  setTasks(rows);
  ctx.render(rows,subjects);
  renderDashboard();
}
async function load(connection) {
  const [rows,subjects] = await Promise.all([connection.list(),connection.subjects()]);
  if (connection === db) { render(rows,subjects); ctx.ready=true; }
}
function sessionChanged(session) {
  const id = session?.user.id ?? null;
  if (id === current) return;
  current = id;
  generation++;
  db = null;
  $('taskForm').reset();
  $('auth').reset();
  $('planner').hidden = !id;
  $('auth').hidden = !!id;
  $('account').textContent = session?.user.email ?? '';
  for (const clear of ctx.clear) clear();
  render([]);
  message('');
  if (id) {
    db = database(client,id);
    const connection = db;
    setTimeout(()=>{ if (connection === db) load(connection).catch(e=>message(e.message)); },0);
  }
}
async function run(work) {
  const stamp = generation;
  const buttons = [...document.querySelectorAll('button')];
  buttons.forEach(b=>b.disabled=true);
  message('Please wait…');
  try {
    const result = await work();
    if (stamp === generation) message(result || '');
  } catch (e) {
    if (stamp === generation) message(e.message);
  } finally { buttons.forEach(b=>b.disabled=false); }
}
async function save(write) {
  const connection = db;
  if (!connection) throw Error('Please sign in.');
  const result = await write(connection);
  if (connection !== db) return;
  try { await load(connection); }
  catch { ctx.ready=false; throw Error('Write succeeded. Reload to refresh before retrying.'); }
  return result;
}
let client;
if (!window.supabase || projectUrl.includes('YOUR_PROJECT') || !/^sb_publishable_[\w-]+$/.test(publishableKey) || publishableKey.endsWith('REPLACE_ME')) {
  message('Check js/config.js and your internet connection. See docs/Database.md.');
  $('auth').hidden = true;
} else {
  client = window.supabase.createClient(projectUrl,publishableKey,
    {auth:{storage:window.sessionStorage, detectSessionInUrl:false}});
  client.auth.onAuthStateChange((event,session)=>sessionChanged(session));
}
$('auth').onsubmit = event => {
  event.preventDefault();
  const register = event.submitter?.id === 'register';
  run(async()=>{
    const credentials = {email:$('email').value.trim(),password:$('password').value};
    const {data,error} = register ? await client.auth.signUp(credentials) :
      await client.auth.signInWithPassword(credentials);
    if (error) throw error;
    if (!data.session) return 'Check your email to confirm, then sign in here.';
  });
};
$('logout').onclick = ()=>run(async()=>{
  const {error} = await client.auth.signOut({scope:'local'});
  if (error) throw error;
});
setupForm(ctx);
setupTaskStatus(run, save);
$('migrate').onclick = ()=>run(async()=>{
  const items = parseLegacy(localStorage.getItem('studyflow_tasks_v1'));
  if (!items.length) return 'No Phase 1 tasks in this browser origin.';
  if (!confirm('Copy '+items.length+' old tasks into '+$('account').textContent+'? Existing IDs will be skipped.')) return 'Cancelled.';
  const count = await save(connection=>connection.insert(items));
  return 'Copied '+count+'. Skipped '+(items.length-count)+' existing IDs.';
});
