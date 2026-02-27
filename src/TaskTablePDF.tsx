// TaskTablePDF.tsx
import React from "react"
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"
import type { Task } from "./types"

interface TaskTablePDFProps {
  tasks: Task[]
}

const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 12, fontFamily: "Helvetica" },
  table: {
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ccc",
    flexDirection: "column", // each row stacked vertically
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row", // each cell horizontal
  },
  tableCol: {
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 5,
    flex: 1, // distribute space evenly
  },
  tableHeader: {
    backgroundColor: "#f3f4f6",
    fontWeight: "bold",
  },
})

export const TaskTablePDF: React.FC<TaskTablePDFProps> = ({ tasks }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.table}>
        {/* Table header */}
        <View style={[styles.tableRow, styles.tableHeader]}>
          <Text style={styles.tableCol}></Text>
          <Text style={styles.tableCol}>ID</Text>
          <Text style={styles.tableCol}>Title</Text>
          <Text style={styles.tableCol}>Category</Text>
          <Text style={styles.tableCol}>Assigned To</Text>
          <Text style={styles.tableCol}>Status</Text>
          <Text style={styles.tableCol}>Notes</Text>
        </View>

        {/* Table rows */}
        {tasks.map((task) => (
          <View key={task.id} style={styles.tableRow}>
            <Text style={styles.tableCol}></Text>
            <Text style={styles.tableCol}>{task.id}</Text>
            <Text style={styles.tableCol}>{task.title}</Text>
            <Text style={styles.tableCol}>{task.category}</Text>
            <Text style={styles.tableCol}>{task.assignedTo}</Text>
            <Text style={styles.tableCol}>{task.status}</Text>
            <Text style={styles.tableCol}>{task.notes}</Text>
          </View>
        ))}
      </View>
    </Page>
  </Document>
)