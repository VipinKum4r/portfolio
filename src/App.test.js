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

test("injecting a fault stops the trace at the failing step and explains it", () => {
  jest.useFakeTimers();
  try {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "RFCOMM refused" }));
    expect(screen.getByRole("button", { name: "RFCOMM refused" })).toHaveAttribute("aria-pressed", "true");
    const rows = document.querySelectorAll(".sx-log li");
    expect(rows).toHaveLength(6); // steps 0-4 plus the failing step
    expect(rows[5]).toHaveClass("fail");
    expect(document.querySelector(".sx-diag")).toBeEmptyDOMElement();
    act(() => {
      jest.advanceTimersByTime(430 * 8);
    });
    expect(document.querySelector(".sx-diag")).toHaveTextContent(/answers DM instead of UA/i);
    fireEvent.click(screen.getByRole("button", { name: "Healthy" }));
    expect(document.querySelectorAll(".sx-log li")).toHaveLength(12);
    expect(document.querySelector(".sx-diag")).toBeEmptyDOMElement();
  } finally {
    jest.useRealTimers();
  }
});

test("steering slider drives the reverse-camera readout", () => {
  render(<App />);
  const slider = screen.getByRole("slider");
  expect(slider).toHaveAttribute("aria-valuetext", "straight");
  fireEvent.change(slider, { target: { value: "14" } });
  expect(slider).toHaveAttribute("aria-valuetext", "14° right");
  fireEvent.click(screen.getByRole("button", { name: /centre wheel/i }));
  expect(slider).toHaveAttribute("aria-valuetext", "straight");
});

test("mobile menu is rendered outside the header and locks page scroll while open", () => {
  render(<App />);
  const menu = document.getElementById("mobile-nav");
  // Regression: inside the header, its backdrop-filter collapsed this position:fixed menu to the header height.
  expect(menu.closest("header")).toBeNull();
  expect(menu).toHaveAttribute("hidden");
  fireEvent.click(screen.getByRole("button", { name: /open menu/i }));
  expect(menu).not.toHaveAttribute("hidden");
  expect(document.documentElement).toHaveClass("menu-open");
  fireEvent.click(screen.getByRole("button", { name: /close menu/i }));
  expect(document.documentElement).not.toHaveClass("menu-open");
});

test("command palette has terminal easter eggs", () => {
  render(<App />);
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  fireEvent.change(screen.getByRole("combobox", { hidden: true }), { target: { value: "adb" } });
  const options = screen.getAllByRole("option", { hidden: true });
  expect(options).toHaveLength(1);
  fireEvent.click(options[0]);
  expect(document.querySelector(".toast")).toHaveTextContent(/devices attached/i);
});

test("contact form swallows honeypot submissions without sending", () => {
  render(<App />);
  const form = document.querySelector("form.form");
  form.querySelector("input[name=from_name]").value = "Bot";
  form.querySelector("input[name=from_email]").value = "bot@example.com";
  form.querySelector("textarea[name=message]").value = "buy now";
  form.querySelector("input[name=company]").value = "Acme";
  expect(form.querySelector("input[name=company]").tabIndex).toBe(-1);
  fireEvent.submit(form);
  expect(document.querySelector(".toast")).toHaveTextContent(/message sent/i);
});
