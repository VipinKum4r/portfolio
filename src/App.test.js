import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  document.documentElement.dataset.theme = "dark";
  window.localStorage.clear();
});

test("renders the page structure", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/vipin\s*kumar/i);
  expect(screen.getByRole("main")).toBeInTheDocument();
  ["skills", "experience", "projects", "education", "contact"].forEach((id) =>
    expect(document.getElementById(id)).toBeInTheDocument()
  );
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
});

test("theme toggle switches and persists the theme", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /switch to light theme/i }));
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(window.localStorage.getItem("theme")).toBe("light");
  expect(screen.getByRole("button", { name: /switch to dark theme/i })).toBeInTheDocument();
});

test("Ctrl+K opens the command palette and filters commands", () => {
  render(<App />);
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  const dialog = screen.getByRole("dialog", { name: /command palette/i, hidden: true });
  expect(dialog).toHaveAttribute("open");
  const input = screen.getByRole("combobox", { hidden: true });
  fireEvent.change(input, { target: { value: "github" } });
  const options = screen.getAllByRole("option", { hidden: true });
  expect(options).toHaveLength(1);
  expect(options[0]).toHaveTextContent(/github/i);
});

test("opening a project shows its case study", () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole("button", { name: /eventloop/i })[0]);
  const title = screen.getByRole("heading", { level: 2, name: /eventloop/i, hidden: true });
  expect(title).toBeInTheDocument();
  act(() => {
    document.querySelector("dialog.cs").close();
  });
});

test("stack explorer switches layers and lists the trace", () => {
  render(<App />);
  expect(screen.getByRole("tab", { name: /bluetooth profiles/i })).toHaveAttribute("aria-selected", "true");
  fireEvent.click(screen.getByRole("tab", { name: /^hci/i }));
  expect(screen.getByRole("tabpanel")).toHaveTextContent(/hci logs and bluetooth sniffer logs/i);
  expect(document.querySelectorAll(".sx-log li")).toHaveLength(12);
});

test("project filters narrow the list", () => {
  render(<App />);
  const before = document.querySelectorAll(".pcard").length;
  fireEvent.click(screen.getByRole("button", { name: "Apps" }));
  expect(document.querySelectorAll(".pcard").length).toBeLessThan(before);
});
