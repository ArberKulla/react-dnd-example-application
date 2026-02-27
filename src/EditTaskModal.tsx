// EditTaskModal.tsx
import React from "react"
import Modal from "react-modal"
import ReactQuill from "react-quill"
import "react-quill/dist/quill.snow.css"
import type { Task } from "./types"

interface EditTaskModalProps {
  isOpen: boolean
  onClose: () => void
  task?: Task
  onSave: (updatedTask: Task) => void
}

interface Step {
  label: string
  color: string
}

const steps: Step[] = [
  { label: "Cancelled", color: "bg-red-300" },
  { label: "New", color: "bg-orange-400" },
  { label: "In Progress", color: "bg-yellow-200" },
  { label: "On Hold", color: "bg-yellow-100" },
  { label: "Completed", color: "bg-green-300" },
]

const categories = ["Feature", "Bug", "Improvement", "Task"]
const assignees = ["Alice", "Bob", "Charlie", "Dave"]

export const EditTaskModal: React.FC<EditTaskModalProps> = ({ isOpen, onClose, task, onSave }) => {
  const [editedTask, setEditedTask] = React.useState<Task>(
    task || { id: 0, title: "", category: "", assignedTo: "", status: "", notes: "" }
  )

  React.useEffect(() => {
    if (task) setEditedTask(task)
  }, [task])

  const handleChange = (field: keyof Task, value: any) => {
    setEditedTask((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    onSave(editedTask)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Edit Task"
      ariaHideApp={false}
      style={{
        content: { maxWidth: "1000px", margin: "auto", padding: "20px", borderRadius: "8px" }
      }}
    >
      <h2 className="text-xl font-bold mb-4">Edit Task</h2>

      {/* Status Steps */}
      <div className="flex w-full mb-4">
        {steps.map((step, index) => {
          const isFirst = index === 0
          const isLast = index === steps.length - 1
          const overlap = 12
          const isSelected = editedTask.status === step.label

          return (
            <div
              key={index}
              onClick={() => handleChange("status", step.label)}
               className={`
              relative flex-1 text-center py-3 text-sm font-medium text-white cursor-pointer
              ${step.color}
              ${isFirst ? "rounded-l-full" : ""}
              ${isLast ? "rounded-r-full" : ""}
            `}
              style={{
                clipPath: isFirst
                  ? `polygon(90% 0%, 100% 50%, 90% 100%, 0% 100%, 0 50%, 0% 0%)`
                  : isLast
                  ? `polygon(90% 0%, 100% 0%, 100% 100%, 0% 100%, 10% 50%, 0% 0%)`
                  : `polygon(90% 0%, 100% 50%, 90% 100%, 0% 100%, 10% 50%, 0% 0%)`,
                marginLeft: isFirst ? 0 : -overlap,
                zIndex: steps.length - index,
                opacity: isSelected ? 1 : 0.5,
                fontWeight: isSelected ? "bold" : "normal",
              }}
            >
              {step.label}
            </div>
          )
        })}
      </div>

      {/* Title */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Title:</label>
        <input
          type="text"
          value={editedTask.title}
          onChange={(e) => handleChange("title", e.target.value)}
          className="w-full border rounded px-2 py-1"
        />
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Category:</label>
        <select
          value={editedTask.category}
          onChange={(e) => handleChange("category", e.target.value)}
          className="w-full border rounded px-2 py-1"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Assigned To */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Assigned To:</label>
        <select
          value={editedTask.assignedTo}
          onChange={(e) => handleChange("assignedTo", e.target.value)}
          className="w-full border rounded px-2 py-1"
        >
          {assignees.map((assignee) => (
            <option key={assignee} value={assignee}>{assignee}</option>
          ))}
        </select>
      </div>

      {/* Notes */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">Notes:</label>
        <ReactQuill
          theme="snow"
          value={editedTask.notes}
          onChange={(value) => handleChange("notes", value)}
          style={{ height: "150px" }}
        />
      </div>

      <div className="flex justify-end gap-2 mt-12">
        <button onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
        <button
          onClick={handleSave}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Save
        </button>
      </div>
    </Modal>
  )
}