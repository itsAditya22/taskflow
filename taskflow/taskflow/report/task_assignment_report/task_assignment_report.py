import frappe


def execute(filters=None):
	return get_columns(), get_data(filters)


def get_columns():
	return [
		{"label": "Task ID", "fieldname": "name", "fieldtype": "Link", "options": "Task Assignment", "width": 140},
		{"label": "Task Title", "fieldname": "task_title", "fieldtype": "Data", "width": 220},
		{"label": "Project", "fieldname": "project", "fieldtype": "Link", "options": "Project", "width": 150},
		{"label": "Priority", "fieldname": "priority", "fieldtype": "Data", "width": 90},
		{"label": "Task Type", "fieldname": "task_type", "fieldtype": "Link", "options": "Task Type", "width": 130},
		{"label": "Status", "fieldname": "status", "fieldtype": "Data", "width": 110},
		{"label": "Assigned By", "fieldname": "assigned_by", "fieldtype": "Link", "options": "User", "width": 160},
		{"label": "Assigned To", "fieldname": "assigned_to", "fieldtype": "Link", "options": "User", "width": 160},
		{"label": "Start Date", "fieldname": "task_start_date", "fieldtype": "Date", "width": 110},
		{"label": "End Date", "fieldname": "task_end_date", "fieldtype": "Date", "width": 110},
	]


def get_data(filters=None):
	conditions = []
	params = {}

	if filters:
		if filters.get("status"):
			conditions.append("status = %(status)s")
			params["status"] = filters["status"]

		if filters.get("priority"):
			conditions.append("priority = %(priority)s")
			params["priority"] = filters["priority"]

		if filters.get("project"):
			conditions.append("project = %(project)s")
			params["project"] = filters["project"]

		if filters.get("task_type"):
			conditions.append("task_type = %(task_type)s")
			params["task_type"] = filters["task_type"]

		if filters.get("assigned_to"):
			conditions.append("assigned_to = %(assigned_to)s")
			params["assigned_to"] = filters["assigned_to"]

		if filters.get("assigned_by"):
			conditions.append("assigned_by = %(assigned_by)s")
			params["assigned_by"] = filters["assigned_by"]

		if filters.get("from_date"):
			conditions.append("task_start_date >= %(from_date)s")
			params["from_date"] = filters["from_date"]

		if filters.get("to_date"):
			conditions.append("task_end_date <= %(to_date)s")
			params["to_date"] = filters["to_date"]

	where = ("WHERE " + " AND ".join(conditions)) if conditions else ""

	return frappe.db.sql(
		f"""
		SELECT
			name, task_title, project, priority, task_type,
			status, assigned_by, assigned_to, task_start_date, task_end_date
		FROM `tabTask Assignment`
		{where}
		ORDER BY modified DESC
		""",
		params,
		as_dict=True,
	)
