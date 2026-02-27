import type { Identifier, XYCoord } from 'dnd-core'
import type { FC } from 'react'
import { useRef, useState } from 'react'
import { useDrag, useDrop } from 'react-dnd'
import type { Task } from "./types"
import StatusBadge from "./StatusBadge"

export interface TaskProps {
  id: any
  task: Task
  index: number
  moveTask: (dragIndex: number, hoverIndex: number) => void
  editNotes: (id: number, newNotes: string) => void
  openModal: (task: Task) => void
}

interface DragItem {
  index: number
  id: string
  type: string
}

export const TaskRow: FC<TaskProps> = ({ id, task, index, moveTask, editNotes, openModal }) => {
  const [isEditing, setIsEditing] = useState(false)

  const ref = useRef<HTMLTableRowElement>(null)
  const dragRef = useRef<HTMLTableDataCellElement>(null)
  const [{ handlerId }, drop] = useDrop<
    DragItem,
    void,
    { handlerId: Identifier | null }
  >({
    accept: 'Task',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      }
    },
    hover(item: DragItem, monitor) {
      if (!ref.current) {
        return
      }
      const dragIndex = item.index
      const hoverIndex = index

      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return
      }

      // Determine rectangle on screen
      const hoverBoundingRect = ref.current?.getBoundingClientRect()

      // Get vertical middle
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2

      // Determine mouse position
      const clientOffset = monitor.getClientOffset()

      // Get pixels to the top
      const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top

      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%

      // Dragging downwards
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return
      }

      // Dragging upwards
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return
      }

      // Time to actually perform the action
      moveTask(dragIndex, hoverIndex)

      // Note: we're mutating the monitor item here!
      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
      item.index = hoverIndex
    },
  })

  const [{ isDragging }, drag, preview] = useDrag({
    type: 'Task',
    item: () => {
      return { id, index }
    },
    collect: (monitor: any) => ({
      isDragging: monitor.isDragging(),
    }),
  })

  const opacity = isDragging ? 0 : 1
  drag(dragRef)
  drop(ref)
  preview(ref)
  return (
    <tr ref={ref} data-handler-id={handlerId} key={task.id} style={{...trStyle, opacity}}>
        <td ref={dragRef} style={tdStyleSpecial}><span role="button">☰</span></td>
        <td style={tdStyle}>{task.id}</td>
        <td style={tdStyle}>{task.title}</td>
        <td style={tdStyle}>{task.category}</td>
        <td style={tdStyle}>{task.assignedTo}</td>
        <td style={tdStyle}>
          <StatusBadge status={task.status} />
        </td>
        <td
          style={tdStyle}
          onClick={() => setIsEditing(true)}
        >
          {isEditing ? (
            <input
              value={task.notes}
              autoFocus
              onChange={(e) => editNotes(id, e.target.value)}
              onBlur={() => setIsEditing(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setIsEditing(false)
              }}
              style={{
                width: "100%",
                border: "1px solid #ccc",
                borderRadius: "4px",
                padding: "4px"
              }}
            />
          ) : (
            task.notes
          )}
        </td>
        <td style={tdStyle}>
        <div style={{ display: "flex", gap: "8px" }}>
            <button style={editBtn} onClick={() => openModal(task)}>Edit</button>
            <button style={deleteBtn}>Delete</button>
        </div>
        </td>
    </tr>
  )
}

const tdStyle: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #eee"
}

const tdStyleSpecial: React.CSSProperties = {
  padding: "12px",
  borderBottom: "1px solid #eee",
  width: "24px",
  cursor: "grab"
}

const trStyle: React.CSSProperties = {
  transition: "background 0.2s"
}

const editBtn: React.CSSProperties = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "4px",
  cursor: "pointer"
}

const deleteBtn: React.CSSProperties = {
  backgroundColor: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "4px",
  cursor: "pointer"
}
