frappe.pages["taskflow"].on_page_load = function (wrapper) {
	let page = frappe.ui.make_app_page({
		parent: wrapper,
		title: "TaskFlow",
		single_column: true,
	});

	frappe.require(["/assets/taskflow/js/petite-vue.iife.js"]).then(() => {
		page.main.html(`
<div id="tf-app" v-scope @vue:mounted="init()" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f4f6fb;min-height:calc(100vh - 60px);padding:0;">

<style>
*{box-sizing:border-box}
#tf-app{color:#1a1f36}
.tf-topbar{background:#fff;border-bottom:1px solid #e5e9f0;padding:16px 28px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100}
.tf-topbar-title{font-size:20px;font-weight:700;color:#1a1f36;display:flex;align-items:center;gap:10px}
.tf-topbar-title svg{color:#5e72e4}
.tf-btn{display:inline-flex;align-items:center;gap:7px;padding:9px 18px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:all .18s}
.tf-btn-primary{background:linear-gradient(135deg,#5e72e4,#825ee4);color:#fff;box-shadow:0 4px 15px rgba(94,114,228,.3)}
.tf-btn-primary:hover{box-shadow:0 6px 20px rgba(94,114,228,.45);transform:translateY(-1px)}
.tf-btn-secondary{background:#fff;color:#5e72e4;border:1.5px solid #d0d7f0}
.tf-btn-secondary:hover{background:#f4f6fb}
.tf-btn-danger{background:#fff;color:#e74c3c;border:1.5px solid #fad0cc}
.tf-btn-danger:hover{background:#fff5f4}
.tf-btn-sm{padding:6px 13px;font-size:13px;border-radius:8px}
.tf-btn-view{padding:9px 20px;font-size:14px;border-radius:9px;font-weight:600}

.page-head {
    display: none;
}

.tf-tabs{display:flex;gap:4px;background:#f4f6fb;padding:4px;border-radius:12px;margin:24px 28px 0}
.tf-tab{padding:9px 22px;border-radius:9px;font-size:14px;font-weight:500;cursor:pointer;border:none;background:transparent;color:#636f8a;transition:all .18s}
.tf-tab.active{background:#fff;color:#5e72e4;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,.08)}
.tf-tab:hover:not(.active){color:#1a1f36}

.tf-toolbar{display:flex;align-items:center;gap:12px;padding:16px 28px;flex-wrap:wrap}
.tf-search{position:relative;flex:1;min-width:200px;max-width:340px}
.tf-search input{width:100%;padding:9px 14px 9px 38px;border:1.5px solid #e5e9f0;border-radius:10px;font-size:14px;background:#fff;color:#1a1f36;outline:none;transition:.18s}
.tf-search input:focus{border-color:#5e72e4;box-shadow:0 0 0 3px rgba(94,114,228,.1)}
.tf-search svg{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:#9aa5c4}
.tf-filter-select{padding:9px 14px;border:1.5px solid #e5e9f0;border-radius:10px;font-size:14px;background:#fff;color:#1a1f36;outline:none;cursor:pointer;min-width:140px}
.tf-filter-select:focus{border-color:#5e72e4}

.tf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:18px;padding:8px 28px 28px}

.tf-card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 12px rgba(0,0,0,.06);border:1.5px solid #edf0f7;transition:all .2s;cursor:pointer;position:relative;overflow:hidden}
.tf-card:hover{box-shadow:0 8px 30px rgba(0,0,0,.12);transform:translateY(-2px);border-color:#c5cde8}
.tf-card-accent{position:absolute;top:0;left:0;width:4px;height:100%;border-radius:4px 0 0 4px}
.tf-card-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px}
.tf-card-title{font-size:15px;font-weight:700;color:#1a1f36;flex:1;margin-right:10px;line-height:1.4}
.tf-badge{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:600;white-space:nowrap}
.tf-badge-open{background:#e8f0fe;color:#3b6ad4}
.tf-badge-progress{background:#fff3cd;color:#b45309}
.tf-badge-completed{background:#d1fae5;color:#047857}
.tf-badge-cancelled{background:#fee2e2;color:#b91c1c}

/* Priority badges */
.tf-priority-low{background:#d1fae5;color:#047857;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:4px}
.tf-priority-medium{background:#fef3c7;color:#92400e;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:4px}
.tf-priority-high{background:#ffedd5;color:#c2410c;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:4px}
.tf-priority-urgent{background:#fee2e2;color:#b91c1c;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:4px}

.tf-card-meta{display:flex;flex-direction:column;gap:6px;margin-top:12px}
.tf-card-meta-row{display:flex;align-items:center;gap:7px;font-size:13px;color:#636f8a}
.tf-card-meta-row svg{flex-shrink:0;color:#9aa5c4}
.tf-card-meta-row strong{color:#1a1f36;font-weight:600}

.tf-card-dates{display:flex;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid #f0f3f9}
.tf-date-item{display:flex;align-items:center;gap:5px;font-size:12px;color:#9aa5c4}
.tf-date-item strong{color:#636f8a;font-weight:600}

.tf-card-actions{display:flex;gap:8px;margin-top:14px}
.tf-card-actions button{flex:1}

.tf-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;text-align:center}
.tf-empty svg{color:#c5cde8;margin-bottom:18px}
.tf-empty h3{font-size:18px;font-weight:700;color:#636f8a;margin:0 0 8px}
.tf-empty p{color:#9aa5c4;font-size:14px;margin:0 0 20px}

.tf-stats{display:flex;gap:16px;padding:20px 28px 0;flex-wrap:wrap}
.tf-stat-card{background:#fff;border-radius:14px;padding:16px 22px;box-shadow:0 2px 10px rgba(0,0,0,.05);border:1.5px solid #edf0f7;display:flex;align-items:center;gap:14px;flex:1;min-width:160px}
.tf-stat-icon{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tf-stat-body{}
.tf-stat-num{font-size:24px;font-weight:800;color:#1a1f36;line-height:1}
.tf-stat-label{font-size:12px;color:#9aa5c4;font-weight:500;margin-top:3px}

/* Modal */
.tf-modal-overlay{position:fixed;inset:0;background:rgba(15,20,40,.55);backdrop-filter:blur(4px);z-index:1050;display:flex;align-items:center;justify-content:center;padding:20px}
.tf-modal{background:#fff;border-radius:20px;width:100%;max-width:620px;max-height:90vh;overflow-y:auto;box-shadow:0 30px 60px rgba(0,0,0,.2)}
.tf-modal-header{padding:24px 28px 0;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;background:#fff;z-index:2;padding-bottom:16px;border-bottom:1px solid #f0f3f9}
.tf-modal-title{font-size:18px;font-weight:700;color:#1a1f36}
.tf-modal-close{width:32px;height:32px;border-radius:8px;border:none;background:#f4f6fb;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#636f8a;transition:.18s}
.tf-modal-close:hover{background:#e5e9f0;color:#1a1f36}
.tf-modal-body{padding:24px 28px}
.tf-modal-footer{padding:16px 28px 24px;display:flex;justify-content:flex-end;gap:10px;border-top:1px solid #f0f3f9}

.tf-form-group{margin-bottom:18px}
.tf-label{display:block;font-size:13px;font-weight:600;color:#636f8a;margin-bottom:7px;text-transform:uppercase;letter-spacing:.04em}
.tf-input{width:100%;padding:10px 14px;border:1.5px solid #e5e9f0;border-radius:10px;font-size:14px;color:#1a1f36;background:#fff;outline:none;transition:.18s}
.tf-input:focus{border-color:#5e72e4;box-shadow:0 0 0 3px rgba(94,114,228,.1)}
.tf-input::placeholder{color:#c5cde8}
textarea.tf-input{resize:vertical;min-height:90px;font-family:inherit}
.tf-form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tf-required{color:#e74c3c}

.tf-avatar{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#5e72e4,#825ee4);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:700;flex-shrink:0}

.tf-over{border:2px solid #e74c3c !important}
.tf-overdue-text{color:#e74c3c;font-weight:600}
.tf-loading{display:flex;align-items:center;justify-content:center;padding:60px;color:#9aa5c4;gap:12px;font-size:15px}

/* Skeleton */
@keyframes shimmer{0%{background-position:-468px 0}100%{background-position:468px 0}}
.tf-skeleton{background:linear-gradient(to right,#f0f3f9 8%,#e5e9f0 18%,#f0f3f9 33%);background-size:800px 100%;animation:shimmer 1.5s infinite linear;border-radius:6px}

/* Detail modal specific */
.tf-detail-section{margin-bottom:22px}
.tf-detail-section-title{font-size:12px;font-weight:700;color:#9aa5c4;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px}
.tf-detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.tf-detail-grid-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.tf-detail-field{background:#f8fafc;border-radius:10px;padding:12px 14px}
.tf-detail-field-label{font-size:11px;color:#9aa5c4;font-weight:600;text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}
.tf-detail-field-value{font-size:14px;color:#1a1f36;font-weight:500}
.tf-description-box{background:#f8fafc;border-radius:10px;padding:14px;font-size:14px;color:#1a1f36;line-height:1.7;min-height:60px}

.tf-tag{display:inline-block;padding:3px 10px;border-radius:6px;font-size:12px;font-weight:600;background:#e8f0fe;color:#3b6ad4;margin-right:6px}

/* Comments */
.tf-comment-list{margin-bottom:16px}
.tf-comment-item{padding:12px 0;border-bottom:1px solid #f0f3f9}
.tf-comment-item:last-child{border-bottom:none}
.tf-comment-header{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.tf-comment-meta{font-size:12px;color:#9aa5c4}
.tf-comment-meta strong{color:#636f8a;font-size:13px}
.tf-comment-content{font-size:13px;color:#1a1f36;line-height:1.6;padding-left:36px}
.comment-input-container{background:#f8fafc;border-radius:12px;padding:14px;border:1.5px solid #e5e9f0}
.comment-input-container textarea{width:100%;padding:10px 14px;border:1.5px solid #e5e9f0;border-radius:10px;font-size:14px;color:#1a1f36;background:#fff;outline:none;resize:vertical;min-height:72px;font-family:inherit;transition:.18s}
.comment-input-container textarea:focus{border-color:#5e72e4;box-shadow:0 0 0 3px rgba(94,114,228,.1)}
.comment-input-container textarea::placeholder{color:#c5cde8}
.tf-comment-actions{display:flex;justify-content:flex-end;margin-top:10px}

/* Searchable user dropdown */
.tf-user-search{position:relative}
.tf-user-search-input{width:100%;padding:10px 38px 10px 14px;border:1.5px solid #e5e9f0;border-radius:10px;font-size:14px;color:#1a1f36;background:#fff;outline:none;transition:.18s}
.tf-user-search-input:focus{border-color:#5e72e4;box-shadow:0 0 0 3px rgba(94,114,228,.1)}
.tf-user-search-input::placeholder{color:#c5cde8}
.tf-user-search-check{position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none}
.tf-user-dropdown{position:absolute;top:calc(100% + 4px);left:0;right:0;background:#fff;border:1.5px solid #5e72e4;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.12);max-height:210px;overflow-y:auto;z-index:300}
.tf-user-dropdown-item{padding:9px 14px;font-size:14px;color:#1a1f36;cursor:pointer;display:flex;align-items:center;gap:10px}
.tf-user-dropdown-item:hover,.tf-user-dropdown-item.selected{background:#f4f6fb;color:#5e72e4}
.tf-user-dropdown-item.selected{font-weight:600}
.tf-user-dropdown-empty{padding:10px 14px;font-size:13px;color:#9aa5c4;text-align:center}

@media(max-width:640px){
  .tf-form-row{grid-template-columns:1fr}
  .tf-detail-grid-3{grid-template-columns:1fr 1fr}
  .tf-grid{padding:8px 14px 28px}
  .tf-stats{padding:16px 14px 0}
  .tf-tabs{margin:16px 14px 0}
  .tf-toolbar{padding:12px 14px}
  .tf-topbar{padding:14px 16px}
}
</style>

<!-- TOP BAR -->
<div class="tf-topbar">
  <div class="tf-topbar-title">
    <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
    TaskFlow
  </div>
  <button class="tf-btn tf-btn-primary" @click="openCreateModal()">
    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
    Assign Task
  </button>
</div>

<!-- STATS -->
<div class="tf-stats">
  <div class="tf-stat-card">
    <div class="tf-stat-icon" style="background:#e8f0fe">
      <svg width="20" height="20" fill="none" stroke="#5e72e4" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
    </div>
    <div class="tf-stat-body">
      <div class="tf-stat-num">{{ stats.total }}</div>
      <div class="tf-stat-label">Total Tasks</div>
    </div>
  </div>
  <div class="tf-stat-card">
    <div class="tf-stat-icon" style="background:#fff3cd">
      <svg width="20" height="20" fill="none" stroke="#b45309" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    </div>
    <div class="tf-stat-body">
      <div class="tf-stat-num">{{ stats.in_progress }}</div>
      <div class="tf-stat-label">In Progress</div>
    </div>
  </div>
  <div class="tf-stat-card">
    <div class="tf-stat-icon" style="background:#d1fae5">
      <svg width="20" height="20" fill="none" stroke="#047857" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    </div>
    <div class="tf-stat-body">
      <div class="tf-stat-num">{{ stats.completed }}</div>
      <div class="tf-stat-label">Completed</div>
    </div>
  </div>
  <div class="tf-stat-card">
    <div class="tf-stat-icon" style="background:#fee2e2">
      <svg width="20" height="20" fill="none" stroke="#b91c1c" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
    </div>
    <div class="tf-stat-body">
      <div class="tf-stat-num">{{ stats.overdue }}</div>
      <div class="tf-stat-label">Overdue</div>
    </div>
  </div>
</div>

<!-- TABS -->
<div class="tf-tabs">
  <button class="tf-tab" :class="{active: tab==='all'}" @click="switchTab('all')">All Tasks</button>
  <button class="tf-tab" :class="{active: tab==='by_me'}" @click="switchTab('by_me')">Assigned by Me</button>
  <button class="tf-tab" :class="{active: tab==='to_me'}" @click="switchTab('to_me')">Assigned to Me</button>
</div>

<!-- TOOLBAR -->
<div class="tf-toolbar">
  <div class="tf-search">
    <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    <input type="text" placeholder="Search tasks..." v-model="search" @input="filterTasks()">
  </div>
  <select class="tf-filter-select" v-model="statusFilter" @change="filterTasks()">
    <option value="">All Status</option>
    <option value="Open">Open</option>
    <option value="In Progress">In Progress</option>
    <option value="Completed">Completed</option>
    <option value="Cancelled">Cancelled</option>
  </select>
  <select class="tf-filter-select" v-model="priorityFilter" @change="filterTasks()">
    <option value="">All Priority</option>
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
    <option value="Urgent">Urgent</option>
  </select>
  <select class="tf-filter-select" v-model="projectFilter" @change="filterTasks()">
    <option value="">All Projects</option>
    <option v-for="p in projects" :value="p.name">{{ p.name }}</option>
  </select>
</div>

<!-- TASK GRID -->
<div v-if="loading" class="tf-loading">
  <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-6.22-8.56"/></svg>
  Loading tasks...
</div>
<div v-else-if="filteredTasks.length === 0" class="tf-empty">
  <svg width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  <h3>No tasks found</h3>
  <p>{{ tab === 'by_me' ? 'You have not assigned any tasks yet.' : tab === 'to_me' ? 'No tasks assigned to you.' : 'No tasks match your filters.' }}</p>
  <button class="tf-btn tf-btn-primary" @click="openCreateModal()">Assign First Task</button>
</div>
<div v-else class="tf-grid">
  <div class="tf-card" v-for="task in filteredTasks" :key="task.name" @click="openDetail(task)">
    <div class="tf-card-accent" :style="'background:'+accentColor(task.status)"></div>
    <div class="tf-card-header">
      <div class="tf-card-title">{{ task.task_title }}</div>
      <span class="tf-badge" :class="badgeClass(task.status)">
        <svg width="8" height="8" :fill="dotColor(task.status)" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4"/></svg>
        {{ task.status }}
      </span>
    </div>
    <div class="tf-card-meta">
      <div class="tf-card-meta-row">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>To: <strong>{{ shortEmail(task.assigned_to) }}</strong></span>
      </div>
      <div class="tf-card-meta-row">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        <span>By: <strong>{{ shortEmail(task.assigned_by) }}</strong></span>
      </div>
      <div class="tf-card-meta-row" v-if="task.project">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
        <span>Project: <strong>{{ task.project }}</strong></span>
      </div>
      <div class="tf-card-meta-row" v-if="task.task_type">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
        <span>Type: <strong>{{ task.task_type }}</strong></span>
      </div>
      <div class="tf-card-meta-row" v-if="task.priority">
        <span :class="priorityClass(task.priority)">{{ task.priority }}</span>
      </div>
    </div>
    <div class="tf-card-dates" v-if="task.task_start_date || task.task_end_date">
      <div class="tf-date-item" v-if="task.task_start_date">
        <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        <span><strong>Start:</strong> {{ formatDate(task.task_start_date) }}</span>
      </div>
      <div class="tf-date-item" v-if="task.task_end_date" :class="isOverdue(task) ? 'tf-overdue-text' : ''">
        <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        <span><strong>Due:</strong> {{ formatDate(task.task_end_date) }}{{ isOverdue(task) ? ' ⚠' : '' }}</span>
      </div>
    </div>
    <div class="tf-card-actions" @click.stop="">
      <button class="tf-btn tf-btn-secondary tf-btn-view" @click.stop="openDetail(task)">
        <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
        View
      </button>
      <button class="tf-btn tf-btn-secondary tf-btn-sm" @click.stop="openEdit(task)" v-if="canEdit(task)">
        <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        Edit
      </button>
      <select class="tf-filter-select tf-btn-sm" style="flex:1;padding:6px 10px;border-radius:8px;font-size:12px" @click.stop="" @change="quickStatus($event, task)" :value="task.status" v-if="canUpdateStatus(task)">
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>
    </div>
  </div>
</div>

<!-- CREATE / EDIT MODAL -->
<div class="tf-modal-overlay" v-if="showModal" @click.self="showModal=false">
  <div class="tf-modal">
    <div class="tf-modal-header">
      <div class="tf-modal-title">{{ editMode ? 'Edit Task' : 'Assign New Task' }}</div>
      <button class="tf-modal-close" @click="showModal=false">
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <div class="tf-modal-body">
      <div class="tf-form-group">
        <label class="tf-label">Task Title <span class="tf-required">*</span></label>
        <input class="tf-input" type="text" v-model="form.task_title" placeholder="Enter task title...">
      </div>
      <div class="tf-form-row">
        <div class="tf-form-group">
          <label class="tf-label">Assign To <span class="tf-required">*</span></label>
          <div class="tf-user-search">
            <input
              class="tf-user-search-input"
              type="text"
              :value="assignSearch"
              placeholder="Search user by name or email..."
              @input="onAssignInput($event)"
              @focus="onAssignFocus()"
              @blur="onAssignBlur()"
              autocomplete="off"
            >
            <svg v-if="form.assigned_to" class="tf-user-search-check" width="16" height="16" fill="none" stroke="#047857" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            <svg v-else class="tf-user-search-check" width="15" height="15" fill="none" stroke="#9aa5c4" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <div class="tf-user-dropdown" v-if="assignDropdownOpen">
              <div v-if="assignFiltered.length > 0">
                <div class="tf-user-dropdown-item"
                  v-for="u in assignFiltered"
                  :key="u.name"
                  :class="{selected: form.assigned_to === u.name}"
                  @mousedown.prevent="selectAssignee(u)">
                  <div class="tf-avatar" style="width:26px;height:26px;font-size:11px;flex-shrink:0">{{ initials(u.name) }}</div>
                  <div style="flex:1;min-width:0;overflow:hidden">
                    <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ u.full_name || u.name }}</div>
                    <div v-if="u.full_name && u.full_name !== u.name" style="font-size:11px;color:#9aa5c4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{{ u.name }}</div>
                  </div>
                </div>
              </div>
              <div v-else class="tf-user-dropdown-empty">No users found</div>
            </div>
          </div>
        </div>
        <div class="tf-form-group">
          <label class="tf-label">Status</label>
          <select class="tf-input" v-model="form.status">
            <option>Open</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </div>
      </div>
      <div class="tf-form-row">
        <div class="tf-form-group">
          <label class="tf-label">Project</label>
          <select class="tf-input" v-model="form.project">
            <option value="">Select project...</option>
            <option v-for="p in projects" :value="p.name">{{ p.name }}</option>
          </select>
        </div>
        <div class="tf-form-group">
          <label class="tf-label">Priority</label>
          <select class="tf-input" v-model="form.priority">
            <option value="">Select priority...</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Urgent</option>
          </select>
        </div>
      </div>
      <div class="tf-form-group">
        <label class="tf-label">Task Type</label>
        <select class="tf-input" v-model="form.task_type">
          <option value="">Select task type...</option>
          <option v-for="tt in taskTypes" :value="tt.name">{{ tt.name }}</option>
        </select>
      </div>
      <div class="tf-form-row">
        <div class="tf-form-group">
          <label class="tf-label">Start Date</label>
          <input class="tf-input" type="date" v-model="form.task_start_date">
        </div>
        <div class="tf-form-group">
          <label class="tf-label">Due Date</label>
          <input class="tf-input" type="date" v-model="form.task_end_date">
        </div>
      </div>
      <div class="tf-form-group">
        <label class="tf-label">Description</label>
        <textarea class="tf-input" v-model="form.task_description" placeholder="Describe the task..." rows="4"></textarea>
      </div>
    </div>
    <div class="tf-modal-footer">
      <button class="tf-btn tf-btn-secondary" @click="showModal=false">Cancel</button>
      <button class="tf-btn tf-btn-primary" @click="saveTask()" :disabled="saving">
        <svg v-if="saving" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-6.22-8.56"/></svg>
        {{ saving ? 'Saving...' : (editMode ? 'Update Task' : 'Assign Task') }}
      </button>
    </div>
  </div>
</div>

<!-- DETAIL MODAL -->
<div class="tf-modal-overlay" v-if="showDetail" @click.self="showDetail=false">
  <div class="tf-modal" v-if="selected">
    <div class="tf-modal-header">
      <div>
        <div style="font-size:12px;color:#9aa5c4;font-weight:600;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">{{ selected.name }}</div>
        <div class="tf-modal-title">{{ selected.task_title }}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="tf-badge" :class="badgeClass(selected.status)">{{ selected.status }}</span>
        <button class="tf-modal-close" @click="showDetail=false">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="tf-modal-body">
      <div class="tf-detail-section">
        <div class="tf-detail-section-title">Assignment</div>
        <div class="tf-detail-grid">
          <div class="tf-detail-field">
            <div class="tf-detail-field-label">Assigned By</div>
            <div class="tf-detail-field-value" style="display:flex;align-items:center;gap:8px">
              <div class="tf-avatar">{{ initials(selected.assigned_by) }}</div>
              {{ shortEmail(selected.assigned_by) }}
            </div>
          </div>
          <div class="tf-detail-field">
            <div class="tf-detail-field-label">Assigned To</div>
            <div class="tf-detail-field-value" style="display:flex;align-items:center;gap:8px">
              <div class="tf-avatar" style="background:linear-gradient(135deg,#11998e,#38ef7d)">{{ initials(selected.assigned_to) }}</div>
              {{ shortEmail(selected.assigned_to) }}
            </div>
          </div>
        </div>
      </div>
      <div class="tf-detail-section" v-if="selected.project || selected.priority || selected.task_type">
        <div class="tf-detail-section-title">Task Details</div>
        <div class="tf-detail-grid-3">
          <div class="tf-detail-field" v-if="selected.project">
            <div class="tf-detail-field-label">Project</div>
            <div class="tf-detail-field-value">{{ selected.project }}</div>
          </div>
          <div class="tf-detail-field" v-if="selected.priority">
            <div class="tf-detail-field-label">Priority</div>
            <div class="tf-detail-field-value"><span :class="priorityClass(selected.priority)">{{ selected.priority }}</span></div>
          </div>
          <div class="tf-detail-field" v-if="selected.task_type">
            <div class="tf-detail-field-label">Task Type</div>
            <div class="tf-detail-field-value">{{ selected.task_type }}</div>
          </div>
        </div>
      </div>
      <div class="tf-detail-section" v-if="selected.task_start_date || selected.task_end_date">
        <div class="tf-detail-section-title">Timeline</div>
        <div class="tf-detail-grid">
          <div class="tf-detail-field" v-if="selected.task_start_date">
            <div class="tf-detail-field-label">Start Date</div>
            <div class="tf-detail-field-value">{{ formatDate(selected.task_start_date) }}</div>
          </div>
          <div class="tf-detail-field" v-if="selected.task_end_date">
            <div class="tf-detail-field-label">Due Date</div>
            <div class="tf-detail-field-value" :class="isOverdue(selected) ? 'tf-overdue-text' : ''">{{ formatDate(selected.task_end_date) }}{{ isOverdue(selected) ? '  Overdue' : '' }}</div>
          </div>
        </div>
      </div>
      <div class="tf-detail-section" v-if="selected.task_description">
        <div class="tf-detail-section-title">Description</div>
        <div class="tf-description-box" v-html="selected.task_description"></div>
      </div>
      <div class="tf-detail-section" v-if="canUpdateStatus(selected)">
        <div class="tf-detail-section-title">Update Status</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button v-for="s in ['Open','In Progress','Completed','Cancelled']" :key="s"
            class="tf-btn tf-btn-sm" :class="selected.status===s ? 'tf-btn-primary' : 'tf-btn-secondary'"
            @click="updateStatus(selected, s)">{{ s }}</button>
        </div>
      </div>

      <!-- COMMENTS SECTION -->
      <div class="tf-detail-section">
        <div class="tf-detail-section-title">Comments</div>
        <div class="tf-comment-list" v-if="comments.length > 0">
          <div class="tf-comment-item" v-for="c in comments" :key="c.name">
            <div class="tf-comment-header">
              <div class="tf-avatar" style="width:30px;height:30px;font-size:12px">{{ initials(c.owner) }}</div>
              <div class="tf-comment-meta">
                <strong>{{ c.comment_by || shortEmail(c.owner) }}</strong>
                <span style="margin-left:6px">{{ formatDatetime(c.creation) }}</span>
              </div>
            </div>
            <div class="tf-comment-content" v-html="c.content"></div>
          </div>
        </div>
        <div v-else style="color:#9aa5c4;font-size:13px;padding:6px 0 14px">No comments yet. Be the first to comment.</div>
        <div class="comment-input-container">
          <textarea v-model="newComment" placeholder="Write a comment..." rows="3"></textarea>
          <div class="tf-comment-actions">
            <button class="tf-btn tf-btn-primary tf-btn-sm" @click="addComment()" :disabled="savingComment || !newComment.trim()">
              <svg v-if="savingComment" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-6.22-8.56"/></svg>
              {{ savingComment ? 'Posting...' : 'Post Comment' }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="tf-modal-footer" v-if="canEdit(selected)">
      <button class="tf-btn tf-btn-danger tf-btn-sm" @click="deleteTask(selected)">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
        Delete
      </button>
      <button class="tf-btn tf-btn-secondary" @click="showDetail=false;openEdit(selected)">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        Edit Task
      </button>
    </div>
  </div>
</div>

<style>@keyframes spin{to{transform:rotate(360deg)}}</style>
</div>
`);

		PetiteVue.createApp({
			// state
			tab: "all",
			tasks: [],
			filteredTasks: [],
			users: [],
			projects: [],
			taskTypes: [],
			loading: true,
			saving: false,
			search: "",
			statusFilter: "",
			priorityFilter: "",
			projectFilter: "",
			showModal: false,
			showDetail: false,
			editMode: false,
			selected: null,
			currentUser: frappe.session.user,
			stats: { total: 0, in_progress: 0, completed: 0, overdue: 0 },
			comments: [],
			newComment: "",
			savingComment: false,
			assignSearch: "",
			assignDropdownOpen: false,
			assignFiltered: [],
			form: {
				name: "",
				task_title: "",
				assigned_to: "",
				status: "Open",
				task_start_date: "",
				task_end_date: "",
				task_description: "",
				project: "",
				priority: "",
				task_type: "",
			},

			init() {
				this.loadUsers();
				this.loadProjects();
				this.loadTaskTypes();
				this.loadTasks();
			},

			loadUsers() {
				frappe.call({
					method: "frappe.client.get_list",
					args: {
						doctype: "User",
						filters: [["enabled", "=", 1], ["name", "!=", "Guest"]],
						fields: ["name", "full_name"],
						limit_page_length: 200,
					},
					callback: (r) => {
						this.users = r.message || [];
					},
				});
			},

			loadProjects() {
				frappe.call({
					method: "frappe.client.get_list",
					args: {
						doctype: "Project",
						fields: ["name"],
						filters: [["status", "not in", ["Completed", "Cancelled"]]],
						limit_page_length: 200,
					},
					callback: (r) => {
						this.projects = r.message || [];
					},
				});
			},

			loadTaskTypes() {
				frappe.call({
					method: "frappe.client.get_list",
					args: {
						doctype: "Task Type",
						fields: ["name"],
						limit_page_length: 100,
					},
					callback: (r) => {
						this.taskTypes = r.message || [];
					},
				});
			},

			loadTasks() {
				this.loading = true;
				frappe.call({
					method: "frappe.client.get_list",
					args: {
						doctype: "Task Assignment",
						fields: [
							"name", "task_title", "assigned_by", "assigned_to",
							"status", "task_start_date", "task_end_date", "task_description",
							"project", "priority", "task_type",
						],
						limit_page_length: 500,
						order_by: "modified desc",
					},
					callback: (r) => {
						this.tasks = r.message || [];
						this.filterTasks();
						this.calcStats();
						this.loading = false;
					},
					error: () => {
						this.loading = false;
						frappe.msgprint("Failed to load tasks. Check permissions.");
					},
				});
			},

			calcStats() {
				const today = new Date().toISOString().split("T")[0];
				this.stats.total = this.tasks.length;
				this.stats.in_progress = this.tasks.filter(t => t.status === "In Progress").length;
				this.stats.completed = this.tasks.filter(t => t.status === "Completed").length;
				this.stats.overdue = this.tasks.filter(t =>
					t.task_end_date && t.task_end_date < today &&
					t.status !== "Completed" && t.status !== "Cancelled"
				).length;
			},

			filterTasks() {
				let list = [...this.tasks];
				if (this.tab === "by_me") list = list.filter(t => t.assigned_by === this.currentUser);
				if (this.tab === "to_me") list = list.filter(t => t.assigned_to === this.currentUser);
				if (this.statusFilter) list = list.filter(t => t.status === this.statusFilter);
				if (this.priorityFilter) list = list.filter(t => t.priority === this.priorityFilter);
				if (this.projectFilter) list = list.filter(t => t.project === this.projectFilter);
				if (this.search) {
					const q = this.search.toLowerCase();
					list = list.filter(t =>
						(t.task_title || "").toLowerCase().includes(q) ||
						(t.assigned_to || "").toLowerCase().includes(q) ||
						(t.assigned_by || "").toLowerCase().includes(q) ||
						(t.project || "").toLowerCase().includes(q)
					);
				}
				this.filteredTasks = list;
			},

			switchTab(t) {
				this.tab = t;
				this.filterTasks();
			},

			openCreateModal() {
				this.editMode = false;
				this.form = {
					name: "", task_title: "", assigned_to: "",
					status: "Open",
					task_start_date: new Date().toISOString().split("T")[0],
					task_end_date: "", task_description: "",
					project: "", priority: "", task_type: "",
				};
				this.assignSearch = "";
				this.assignFiltered = [];
				this.assignDropdownOpen = false;
				this.showModal = true;
			},

			openEdit(task) {
				this.editMode = true;
				this.form = {
					name: task.name,
					task_title: task.task_title,
					assigned_to: task.assigned_to,
					status: task.status,
					task_start_date: task.task_start_date || "",
					task_end_date: task.task_end_date || "",
					task_description: task.task_description || "",
					project: task.project || "",
					priority: task.priority || "",
					task_type: task.task_type || "",
				};
				const u = this.users.find(u => u.name === task.assigned_to);
				this.assignSearch = u ? (u.full_name || u.name) : (task.assigned_to || "");
				this.assignFiltered = [];
				this.assignDropdownOpen = false;
				this.showModal = true;
			},

			openDetail(task) {
				this.selected = task;
				this.comments = [];
				this.newComment = "";
				this.showDetail = true;
				this.loadComments(task.name);
			},

			onAssignInput(e) {
				this.assignSearch = e.target.value;
				this.form.assigned_to = "";
				this.assignDropdownOpen = true;
				const q = this.assignSearch.toLowerCase();
				this.assignFiltered = q
					? this.users.filter(u =>
						(u.full_name || "").toLowerCase().includes(q) ||
						(u.name || "").toLowerCase().includes(q)
					)
					: this.users.slice(0, 20);
			},

			onAssignFocus() {
				this.assignDropdownOpen = true;
				if (!this.assignSearch) {
					this.assignFiltered = this.users.slice(0, 20);
				} else {
					const q = this.assignSearch.toLowerCase();
					this.assignFiltered = this.users.filter(u =>
						(u.full_name || "").toLowerCase().includes(q) ||
						(u.name || "").toLowerCase().includes(q)
					);
				}
			},

			onAssignBlur() {
				setTimeout(() => {
					this.assignDropdownOpen = false;
					if (!this.form.assigned_to) this.assignSearch = "";
				}, 200);
			},

			selectAssignee(user) {
				this.form.assigned_to = user.name;
				this.assignSearch = user.full_name || user.name;
				this.assignDropdownOpen = false;
				this.assignFiltered = [];
			},

			loadComments(taskName) {
				frappe.call({
					method: "frappe.client.get_list",
					args: {
						doctype: "Comment",
						filters: [
							["reference_doctype", "=", "Task Assignment"],
							["reference_name", "=", taskName],
							["comment_type", "=", "Comment"],
						],
						fields: ["name", "content", "owner", "creation", "comment_by"],
						order_by: "creation asc",
						limit_page_length: 50,
					},
					callback: (r) => {
						this.comments = r.message || [];
					},
				});
			},

			addComment() {
				if (!this.newComment.trim() || !this.selected) return;
				this.savingComment = true;
				frappe.call({
					method: "frappe.desk.form.utils.add_comment",
					args: {
						reference_doctype: "Task Assignment",
						reference_name: this.selected.name,
						content: this.newComment,
						comment_email: frappe.session.user,
						comment_by: frappe.session.user_fullname || frappe.session.user,
					},
					callback: () => {
						this.savingComment = false;
						this.newComment = "";
						this.loadComments(this.selected.name);
						frappe.show_alert({ message: "Comment added!", indicator: "green" });
					},
					error: () => {
						this.savingComment = false;
						frappe.msgprint("Failed to add comment.");
					},
				});
			},

			saveTask() {
				if (!this.form.task_title) {
					frappe.msgprint({ title: "Validation", message: "Task Title is required.", indicator: "red" });
					return;
				}
				if (!this.form.assigned_to) {
					frappe.msgprint({ title: "Validation", message: "Please select a user to assign to.", indicator: "red" });
					return;
				}
				if (this.form.task_end_date && this.form.task_start_date && this.form.task_end_date < this.form.task_start_date) {
					frappe.msgprint({ title: "Validation", message: "End Date cannot be before Start Date.", indicator: "red" });
					return;
				}
				this.saving = true;
				if (this.editMode) {
					frappe.call({
						method: "frappe.client.set_value",
						args: {
							doctype: "Task Assignment",
							name: this.form.name,
							fieldname: {
								task_title: this.form.task_title,
								assigned_to: this.form.assigned_to,
								status: this.form.status,
								task_start_date: this.form.task_start_date || null,
								task_end_date: this.form.task_end_date || null,
								task_description: this.form.task_description,
								project: this.form.project || null,
								priority: this.form.priority || null,
								task_type: this.form.task_type || null,
							},
						},
						callback: () => {
							this.saving = false;
							this.showModal = false;
							frappe.show_alert({ message: "Task updated successfully!", indicator: "green" });
							this.loadTasks();
						},
						error: () => {
							this.saving = false;
							frappe.msgprint("Failed to update task.");
						},
					});
				} else {
					frappe.call({
						method: "frappe.client.insert",
						args: {
							doc: {
								doctype: "Task Assignment",
								task_title: this.form.task_title,
								assigned_to: this.form.assigned_to,
								assigned_by: this.currentUser,
								status: this.form.status,
								task_start_date: this.form.task_start_date || null,
								task_end_date: this.form.task_end_date || null,
								task_description: this.form.task_description,
								project: this.form.project || null,
								priority: this.form.priority || null,
								task_type: this.form.task_type || null,
							},
						},
						callback: () => {
							this.saving = false;
							this.showModal = false;
							frappe.show_alert({ message: "Task assigned successfully!", indicator: "green" });
							this.loadTasks();
						},
						error: () => {
							this.saving = false;
							frappe.msgprint("Failed to assign task. Check permissions.");
						},
					});
				}
			},

			quickStatus(event, task) {
				const newStatus = event.target.value;
				frappe.call({
					method: "frappe.client.set_value",
					args: { doctype: "Task Assignment", name: task.name, fieldname: "status", value: newStatus },
					callback: () => {
						task.status = newStatus;
						this.calcStats();
						this.filterTasks();
						frappe.show_alert({ message: "Status updated!", indicator: "green" });
					},
				});
			},

			updateStatus(task, status) {
				frappe.call({
					method: "frappe.client.set_value",
					args: { doctype: "Task Assignment", name: task.name, fieldname: "status", value: status },
					callback: () => {
						task.status = status;
						this.selected = { ...task };
						this.calcStats();
						this.filterTasks();
						frappe.show_alert({ message: "Status updated!", indicator: "green" });
					},
				});
			},

			deleteTask(task) {
				frappe.confirm(
					`Delete task "<b>${task.task_title}</b>"? This cannot be undone.`,
					() => {
						frappe.call({
							method: "frappe.client.delete",
							args: { doctype: "Task Assignment", name: task.name },
							callback: () => {
								this.showDetail = false;
								frappe.show_alert({ message: "Task deleted.", indicator: "orange" });
								this.loadTasks();
							},
						});
					}
				);
			},

			canEdit(task) {
				return task && (task.assigned_by === this.currentUser || frappe.user.has_role("System Manager"));
			},

			canUpdateStatus(task) {
				return task && (
					task.assigned_by === this.currentUser ||
					task.assigned_to === this.currentUser ||
					frappe.user.has_role("System Manager")
				);
			},

			// Helpers
			badgeClass(status) {
				return {
					"tf-badge-open": status === "Open",
					"tf-badge-progress": status === "In Progress",
					"tf-badge-completed": status === "Completed",
					"tf-badge-cancelled": status === "Cancelled",
				};
			},
			priorityClass(priority) {
				return {
					"tf-priority-low": priority === "Low",
					"tf-priority-medium": priority === "Medium",
					"tf-priority-high": priority === "High",
					"tf-priority-urgent": priority === "Urgent",
				};
			},
			accentColor(status) {
				return { Open: "#5e72e4", "In Progress": "#f59e0b", Completed: "#10b981", Cancelled: "#ef4444" }[status] || "#ccc";
			},
			dotColor(status) {
				return { Open: "#3b6ad4", "In Progress": "#b45309", Completed: "#047857", Cancelled: "#b91c1c" }[status] || "#ccc";
			},
			isOverdue(task) {
				if (!task.task_end_date || task.status === "Completed" || task.status === "Cancelled") return false;
				return task.task_end_date < new Date().toISOString().split("T")[0];
			},
			formatDate(d) {
				if (!d) return "";
				const dt = new Date(d + "T00:00:00");
				return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
			},
			formatDatetime(dt) {
				if (!dt) return "";
				return new Date(dt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
			},
			shortEmail(email) {
				if (!email) return "";
				return email.includes("@") ? email.split("@")[0] : email;
			},
			initials(email) {
				if (!email) return "?";
				return email.split("@")[0].slice(0, 2).toUpperCase();
			},
		}).mount("#tf-app");
	});
};
