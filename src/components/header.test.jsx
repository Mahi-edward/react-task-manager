import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Header from "./Header";
import "@testing-library/jest-dom";

describe("Header component", () => {
  test("should render component corretly", () => {
    render(<Header />);
    const headingElement = screen.getByRole("heading", { level: 1 });
    expect(headingElement).toBeInTheDocument();
  });

  test("Should render with default title when no title prop passed", () => {
    render(<Header />);
    const headingElement = screen.getByRole("heading", {
      level: 1,
      name: /My Task Manager/,
    });
    expect(headingElement).toBeInTheDocument();
  });

  test("Should render the title passed prop", () => {
    render(<Header title={"Notion Task Manager"} />);
    const headingElement = screen.getByText(/notion Task Manager/i);
    expect(headingElement).toBeInTheDocument(headingElement);
  });
});
