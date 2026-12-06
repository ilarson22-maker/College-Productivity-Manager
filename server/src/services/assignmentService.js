const assignmentModel = require("../models/assignmentModel");

// Get all assignments.
const getAssignments = async () => {
    return await assignmentModel.getAllAssignments();
};

// Add a new assignment.
const addAssignment = async (title, dueDate, priority = "Medium") => {
    if (!title || title.trim() === "") {
        throw new Error("Assignment title is required.");
    }

    const validPriorities = ["Low", "Medium", "High"];

    if (!validPriorities.includes(priority)) {
        throw new Error("Please select a valid priority.");
    }

    return await assignmentModel.createAssignment(
        title.trim(),
        dueDate,
        priority
    );
};

// Update assignment completion status.
const completeAssignment = async (id, completed) => {
    return await assignmentModel.updateAssignment(id, completed);
};

// Delete an assignment.
const removeAssignment = async (id) => {
    return await assignmentModel.deleteAssignment(id);
};

module.exports = {
    getAssignments,
    addAssignment,
    completeAssignment,
    removeAssignment
};