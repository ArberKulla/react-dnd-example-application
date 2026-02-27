// TaskTable.tsx
import React, { useState, useCallback } from "react"
import { mockData } from "./mockData"
import update from 'immutability-helper'
import type { Task } from "./types"
import { TaskRow } from "./TaskRow"
import { PDFDownloadLink } from "@react-pdf/renderer"
import { TaskTablePDF } from "./TaskTablePDF"
import { EditTaskModal } from "./EditTaskModal"

export default function TaskTable() {
  const [tasks, setTasks] = useState<Task[]>(() => mockData)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const moveTask = useCallback((dragIndex: number, hoverIndex: number) => {
    setTasks((prevTasks: Task[]) =>
      update(prevTasks, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, prevTasks[dragIndex] as Task],
        ],
      }),
    )
  }, [])

  const editNotes = (id: number, newNotes: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, notes: newNotes } : task
      )
    )
  }

  const onSave = (updatedTask: Task) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    )
  }

  const openModal = (task: Task) => {
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setSelectedTask(null)
    setIsModalOpen(false)
  }

  return (
    <div style={{ padding: "20px" }}>
      <PDFDownloadLink
        document={<TaskTablePDF tasks={tasks} />}
        fileName="tasks.pdf"
        style={{ marginBottom: "20px", display: "inline-block", padding: "8px 12px", backgroundColor: "#2563eb", color: "white", borderRadius: "4px", textDecoration: "none" }}
      >
        {({ loading }) => (loading ? "Preparing PDF..." : "Download PDF")}
      </PDFDownloadLink>
      <table style={tableStyle}>
        <thead style={{ background: "#f3f4f6" }}>
          <tr>
            <th></th>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Task Title</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Assigned To</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Notes</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              id={task.id}
              task={task}
              index={tasks.findIndex((t) => t.id === task.id)}
              moveTask={moveTask}
              editNotes={editNotes}
              openModal={() => openModal(task)}
            />
          ))}
        </tbody>
      </table>

      <EditTaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
        task={selectedTask || undefined}
        onSave={onSave}
      />
    </div>
  )
}

/* Small Component for Status */
/* Styles */

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  backgroundColor: "white"
}

const thStyle: React.CSSProperties = {
  padding: "12px",
  textAlign: "left",
  borderBottom: "1px solid #ddd"
}