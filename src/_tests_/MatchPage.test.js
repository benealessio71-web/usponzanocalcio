import React from "react";
import { render, screen } from "@testing-library/react";
import MatchPage from "../components/pages/MatchPage";
import axios from "axios";
import MockAdapter from "axios-mock-adapter";

// Polyfill per matchMedia
beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(), // deprecated
      removeListener: jest.fn(), // deprecated
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
});


const mock = new MockAdapter(axios);

describe("MatchPage Component", () => {
  beforeEach(() => {
    mock.reset();
  });

  it("should display loading text while data is being fetched", () => {
    render(<MatchPage />);
    expect(screen.getByText("Caricamento...")).toBeInTheDocument();
  });

  it("should display an error message when API call fails", async () => {
    mock.onGet("http://localhost:3000/match/1").reply(500);
    render(<MatchPage />);
    expect(
      await screen.findByText(
        "Non è stato possibile caricare i dati della partita."
      )
    ).toBeInTheDocument();
  });

  it("should display match data when API call succeeds", async () => {
    mock.onGet("http://localhost:3000/match/1").reply(200, {
      id: 1,
      home_team_id: 38900,
      home_team_position: 1,
      opponent_team_name: "Opponent FC",
      opponent_team_logo: "opponent-logo.png",
      match_date: "2023-09-01T15:00:00Z",
    });

    render(<MatchPage />);
    expect(await screen.findByText("US Ponzano")).toBeInTheDocument();
    expect(await screen.findByText("Opponent FC")).toBeInTheDocument();
  });
});
