import frappe


def get_task_permission(user):
	"""Filter Task list based on user roles and assignment"""
	if not user:
		user = frappe.session.user

	allowed_roles = ["System Manager", "Task Manager", "Project Manager"]
	user_roles = frappe.get_roles(user)
	if any(role in allowed_roles for role in user_roles):
		return ""

	return f"""(`tabTask`.`_assign` LIKE '%"{user}"%')"""


def get_task_assignment_permission(user):
	"""Users can only see Task Assignments where they are the assigner or assignee."""
	if not user:
		user = frappe.session.user

	if "System Manager" in frappe.get_roles(user):
		return ""

	escaped = frappe.db.escape(user)
	return f"""(
		`tabTask Assignment`.`assigned_by` = {escaped}
		OR `tabTask Assignment`.`assigned_to` = {escaped}
	)"""


def has_task_assignment_permission(doc, ptype="read", user=None):
	"""Document-level permission: assigner and assignee can read; only assigner can write/delete."""
	if not user:
		user = frappe.session.user

	if "System Manager" in frappe.get_roles(user):
		return True

	if ptype in ("write", "delete", "submit", "cancel"):
		return doc.assigned_by == user

	return doc.assigned_by == user or doc.assigned_to == user