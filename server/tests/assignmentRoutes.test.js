const request = require("supertest");
const app = require("../src/index");

jest.mock("../src/services/assignmentService", () => ({
    getAssignments: jest.fn(),
    addAssignment: jest.fn(),
    completeAssignment: jest.fn(),
    removeAssignment: jest.fn()
}));

const assignmentService = require("../src/services/assignmentService");

describe("Assignment API Integration Tests", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("GET /api/assignments should return all assignments", async () => {
        const assignments = [
            { id: 1, title: "Programming Homework" }
        ];

        assignmentService.getAssignments.mockResolvedValue(assignments);

        const response = await request(app)
            .get("/api/assignments");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(assignments);
    });

    test("POST /api/assignments should create an assignment", async () => {
        const assignment = {
            id: 1,
            title: "Math Homework",
            priority: "High"
        };

        assignmentService.addAssignment.mockResolvedValue(assignment);

        const response = await request(app)
            .post("/api/assignments")
            .send({
                title: "Math Homework",
                dueDate: "2026-12-10",
                priority: "High"
            });

        expect(response.status).toBe(201);
        expect(response.body).toEqual(assignment);
    });

    test("PATCH /api/assignments/:id should update completion", async () => {
        const assignment = { id: 1, completed: true };

        assignmentService.completeAssignment.mockResolvedValue(assignment);

        const response = await request(app)
            .patch("/api/assignments/1")
            .send({ completed: true });

        expect(response.status).toBe(200);
        expect(response.body).toEqual(assignment);
    });

    test("PATCH should return 404 when assignment is not found", async () => {
        assignmentService.completeAssignment.mockResolvedValue(null);

        const response = await request(app)
            .patch("/api/assignments/999")
            .send({ completed: true });

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Assignment not found.");
    });

    test("DELETE /api/assignments/:id should delete an assignment", async () => {
        assignmentService.removeAssignment.mockResolvedValue({ id: 1 });

        const response = await request(app)
            .delete("/api/assignments/1");

        expect(response.status).toBe(200);
        expect(response.body.message).toBe(
            "Assignment deleted successfully."
        );
    });

    test("DELETE should return 404 when assignment is not found", async () => {
        assignmentService.removeAssignment.mockResolvedValue(null);

        const response = await request(app)
            .delete("/api/assignments/999");

        expect(response.status).toBe(404);
        expect(response.body.message).toBe("Assignment not found.");
    });

    test("POST should reject an assignment with an invalid priority", async () => {
        assignmentService.addAssignment.mockRejectedValue(
            new Error("Please select a valid priority.")
        );

        const response = await request(app)
            .post("/api/assignments")
            .send({
                title: "Math Homework",
                dueDate: "2026-12-10",
                priority: "Urgent"
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toBe(
            "Please select a valid priority."
        );
    });

    test("GET should handle a server error", async () => {
        assignmentService.getAssignments.mockRejectedValue(
            new Error("Database error")
        );

        const response = await request(app)
            .get("/api/assignments");

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Database error");
    });

    test("PATCH should handle a server error", async () => {
        assignmentService.completeAssignment.mockRejectedValue(
            new Error("Database error")
        );

        const response = await request(app)
            .patch("/api/assignments/1")
            .send({ completed: true });

        expect(response.status).toBe(500);
        expect(response.body.message).toBe("Database error");
    });
});