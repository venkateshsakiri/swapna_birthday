import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MusicToggle from "@/components/MusicToggle";

const blockedError = () => new DOMException("Autoplay blocked", "NotAllowedError");

describe("MusicToggle", () => {
  const play = vi.fn();
  const pause = vi.fn();
  const load = vi.fn();

  beforeEach(() => {
    play.mockReset().mockResolvedValue(undefined);
    pause.mockReset();
    load.mockReset();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(load);
  });

  afterEach(() => {
    // Unmount while the audio mocks are still active.
    cleanup();
    vi.restoreAllMocks();
  });

  const renderToggle = async () => {
    await act(async () => {
      render(<MusicToggle />);
    });
  };

  it("is on and attempts playback by default", async () => {
    await renderToggle();
    expect(screen.getByRole("button", { name: "Mute music" })).toBeInTheDocument();
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("starts on the first page interaction when autoplay is blocked", async () => {
    play.mockRejectedValueOnce(blockedError());
    await renderToggle();
    expect(screen.getByRole("button", { name: "Mute music" })).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(document.body);
    });
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("starts on first touch (pointerdown) and ignores later gestures once playing", async () => {
    play.mockRejectedValueOnce(blockedError());
    await renderToggle();
    await act(async () => {
      fireEvent.pointerDown(document.body);
    });
    expect(play).toHaveBeenCalledTimes(2);
    await act(async () => {
      fireEvent.click(document.body);
    });
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("buffers the song once the page has loaded", async () => {
    // jsdom reports document.readyState as "complete", so buffering happens on mount.
    await renderToggle();
    expect(load).toHaveBeenCalledTimes(1);
    expect(document.readyState).toBe("complete");
  });

  it("starts, rather than mutes, when the button is the first interaction", async () => {
    play.mockRejectedValueOnce(blockedError());
    await renderToggle();
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(play).toHaveBeenCalledTimes(2);
    expect(pause).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Mute music" })).toBeInTheDocument();
  });

  it("stays off after the visitor mutes it", async () => {
    await renderToggle();
    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });
    expect(pause).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Play music" })).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(document.body);
    });
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("shows the off state when the audio file cannot be played", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    play.mockRejectedValueOnce(new DOMException("No source", "NotSupportedError"));
    await renderToggle();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Play music" })).toBeInTheDocument(),
    );
  });
});
