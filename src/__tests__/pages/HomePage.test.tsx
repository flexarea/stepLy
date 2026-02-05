// !STARTERCONF You should delete this page

import { render, screen } from "@testing-library/react";

import VideoFrame from "@/app/(main)/player/components/videoFrame";

describe("Homepage", () => {
  it("renders the Components", () => {
    render(<VideoFrame />);
    const heading = screen.getByText(/A starter for Next.js/i);
    expect(heading).toBeInTheDocument();
  });
});
