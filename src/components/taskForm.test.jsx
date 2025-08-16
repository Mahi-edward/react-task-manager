import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import "@testing-library/jest-dom";
import TaskForm from "./TaskForm";
import userEvent from "@testing-library/user-event";

describe("Task Form", () => {
  test("should render correctly", () => {
    render(<TaskForm />);
    const formElement = screen.getByRole("form");
    const inputElement = screen.getByPlaceholderText(/task title/i);
    const buttonElement = screen.getByText("Add Task");

    expect(formElement).toBeInTheDocument();
    expect(inputElement).toBeInTheDocument();
    expect(buttonElement).toBeInTheDocument();
  });

  test("Should Input type work", async () => {
    const user = userEvent.setup();

    render(<TaskForm />);

    const inputElement = screen.getByPlaceholderText(/task title/i);

    await user.type(inputElement, "New task");

    expect(inputElement).toHaveValue("New task");
  });

  test("Submit with empty input", async () => {
    const user = userEvent.setup();

    render(<TaskForm />);

    const buttonElement = screen.getByRole("button", { name: "Add Task" });

    await user.click(buttonElement);

    expect(screen.getByRole("alert")).toHaveTextContent(
      /task title is required/i
    );
  });
  test("Submit with valid input", async () => {
    const handleOnAdd = vi.fn();
    const user = userEvent.setup();

    render(<TaskForm onAdd={handleOnAdd} />);

    const inputElement = screen.getByPlaceholderText(/task title/i);
    const buttonElement = screen.getByRole("button", { name: "Add Task" });

    await user.type(inputElement, "New Task 1");
    await user.click(buttonElement);

    expect(handleOnAdd).toHaveBeenCalledTimes(1);

    expect(screen.getByRole("alert")).toHaveTextContent("");
  });
});
