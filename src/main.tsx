import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TaskTable from './App.tsx'
import { DndProvider } from 'react-dnd/dist/core/index'
import { HTML5Backend } from 'react-dnd-html5-backend'
import 'react-quill/dist/quill.snow.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DndProvider backend={HTML5Backend}>
    <TaskTable />
    </DndProvider>
  </StrictMode>,
)
