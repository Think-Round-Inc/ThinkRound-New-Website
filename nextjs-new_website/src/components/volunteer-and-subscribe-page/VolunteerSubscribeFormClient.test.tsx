
/**
 * @vitest-environment jsdom
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import VolunteerSubscribeFormClient from "./VolunteerSubscribeFormClient";

// Mock the Interest dropdown
vi.mock("@/app/volunteer/components/Interest", () => ({
  default: ({
    value,
    onChange,
    error,
  }: {
    value: string;
    onChange: (value: string) => void;
    error?: string;
  }) => (
    <div>
      <label htmlFor="interest">Interest</label>
      <select
        id="interest"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select an interest</option>
        <option value="Art">Art</option>
      </select>
      {error && <p>{error}</p>}
    </div>
  ),
}));

// Mock the Subject dropdown
vi.mock("@/app/subscribe/components/Subject", () => ({
  default: ({
    value,
    onChange,
    error,
  }: {
    value: string;
    onChange: (value: string) => void;
    error?: string;
  }) => (
    <div>
      <label htmlFor="subject">Subject</label>
      <select
        id="subject"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select a subject</option>
        <option value="Newsletter">Newsletter</option>
      </select>
      {error && <p>{error}</p>}
    </div>
  ),
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function fillCommonFields() {
  fireEvent.change(screen.getByLabelText(/first name/i), {
    target: { value: "John" },
  });

  fireEvent.change(screen.getByLabelText(/last name/i), {
    target: { value: "Doe" },
  });

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: "john@example.com" },
  });

  fireEvent.change(screen.getByLabelText(/message/i), {
    target: { value: "I would like to participate." },
  });
}

describe("VolunteerSubscribeFormClient", () => {
  it("shows required-field errors for an empty volunteer form", () => {
    const mockFetch = vi.fn();
    vi.stubGlobal("fetch", mockFetch);

    render(<VolunteerSubscribeFormClient id="volunteer" />);

    fireEvent.click(
      screen.getByRole("button", { name: "SUBMIT" })
    );

    expect(screen.getByText("First name is required")).toBeTruthy();
    expect(screen.getByText("Last name is required")).toBeTruthy();
    expect(screen.getByText("Email is required")).toBeTruthy();
    expect(screen.getByText("Message is required")).toBeTruthy();
    expect(screen.getByText("Please select an option")).toBeTruthy();

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("shows required-field errors for an empty subscribe form", () => {
    const mockFetch = vi.fn();
    vi.stubGlobal("fetch", mockFetch);

    render(<VolunteerSubscribeFormClient id="subscribe" />);

    fireEvent.click(
      screen.getByRole("button", { name: "SUBMIT" })
    );

    expect(screen.getByText("First name is required")).toBeTruthy();
    expect(screen.getByText("Last name is required")).toBeTruthy();
    expect(screen.getByText("Email is required")).toBeTruthy();
    expect(screen.getByText("Message is required")).toBeTruthy();
    expect(screen.getByText("Subject is required")).toBeTruthy();

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("submits a valid volunteer form successfully", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    vi.stubGlobal("fetch", mockFetch);

    render(<VolunteerSubscribeFormClient id="volunteer" />);

    fillCommonFields();

    fireEvent.change(screen.getByLabelText("Interest"), {
      target: { value: "Art" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "SUBMIT" })
    );

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        "/api/forms/volunteer",
        expect.objectContaining({
          method: "POST",
        })
      );
    });

    const request = mockFetch.mock.calls[0][1];

    expect(JSON.parse(request.body)).toMatchObject({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      interest: "Art",
    });

    expect(
      await screen.findByRole("dialog", { name: "Success" })
    ).toBeTruthy();
  });

  it("submits a valid subscribe form successfully", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    vi.stubGlobal("fetch", mockFetch);

    render(<VolunteerSubscribeFormClient id="subscribe" />);

    fillCommonFields();

    fireEvent.change(screen.getByLabelText("Subject"), {
      target: { value: "Newsletter" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "SUBMIT" })
    );

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith(
        "/api/forms/subscribe",
        expect.objectContaining({
          method: "POST",
        })
      );
    });

    const request = mockFetch.mock.calls[0][1];

    expect(JSON.parse(request.body)).toMatchObject({
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      subject: "Newsletter",
    });

    expect(
      await screen.findByRole("dialog", { name: "Success" })
    ).toBeTruthy();
  });
});
