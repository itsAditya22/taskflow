import frappe
from frappe.model.document import Document


class TaskAssignment(Document):
	def before_insert(self):
		self.assigned_by = frappe.session.user

	def validate(self):
		if self.task_end_date and self.task_start_date:
			if self.task_end_date < self.task_start_date:
				frappe.throw("End Date cannot be before Start Date")

	# def after_insert(self):
	# 	self._notify_assignee("assigned")

	# def on_update(self):
	# 	if self.has_value_changed("assigned_to"):
	# 		self._notify_assignee("reassigned")

	# def _notify_assignee(self, action):
	# 	assignee_email = frappe.db.get_value("User", self.assigned_to, "email")
	# 	assigner_name = frappe.db.get_value("User", self.assigned_by, "full_name") or self.assigned_by
	# 	if not assignee_email:
	# 		return

	# 	due_line = ""
	# 	if self.task_end_date:
	# 		due_line = f"<p><b>Due Date:</b> {frappe.format(self.task_end_date, {'fieldtype': 'Date'})}</p>"

	# 	desc_line = ""
	# 	if self.task_description:
	# 		desc_line = f"<div style='margin-top:10px;padding:12px;background:#f8fafc;border-radius:8px;'>{self.task_description}</div>"

	# 	subject = f"[TaskFlow] Task {action}: {self.task_title}"
	# 	message = f"""
	# 	<div style="font-family:-apple-system,sans-serif;max-width:500px;">
	# 		<div style="background:linear-gradient(135deg,#5e72e4,#825ee4);padding:20px 24px;border-radius:12px 12px 0 0;">
	# 			<h2 style="color:#fff;margin:0;font-size:18px;">Task {action.title()}</h2>
	# 		</div>
	# 		<div style="padding:20px 24px;border:1px solid #e5e9f0;border-top:none;border-radius:0 0 12px 12px;">
	# 			<p style="margin:0 0 8px;"><b>Task:</b> {self.task_title}</p>
	# 			<p style="margin:0 0 8px;"><b>Assigned by:</b> {assigner_name}</p>
	# 			<p style="margin:0 0 8px;"><b>Status:</b> {self.status}</p>
	# 			{due_line}
	# 			{desc_line}
	# 			<p style="margin:18px 0 0;font-size:13px;color:#9aa5c4;">Login to TaskFlow to view and update this task.</p>
	# 		</div>
	# 	</div>
	# 	"""

	# 	frappe.sendmail(
	# 		recipients=[assignee_email],
	# 		subject=subject,
	# 		message=message,
	# 		now=True,
	# 	)
