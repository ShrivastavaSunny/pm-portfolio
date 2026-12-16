import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { calculateBinaryMetrics, calculateRice, estimateMonthlyCost, rankByRice } from "../lib/metrics";
import type { PrioritizationOption } from "../lib/metrics";
import { achievements, certificates, independentProjects, professionalProjects } from "../lib/portfolio";
import { withBasePath } from "../lib/paths";

describe("portfolio product behavior", () => {
  it("keeps professional outcomes evidence-based", () => {
    expect(achievements.map(({ value }) => value)).toEqual(["25", "35", "20", "Billing gaps"]);
    expect(professionalProjects).toHaveLength(4);
    expect(professionalProjects[2].outcome).toContain("No recovery amount is claimed");
  });

  it("keeps certificate downloads in the portfolio library", () => {
    expect(certificates).toHaveLength(4);
    expect(certificates.every(({ href }) => (
      href.startsWith("/assets/certificates/")
      && existsSync(resolve(process.cwd(), "public", href.slice(1)))
    ))).toBe(true);
  });

  it("labels the Urban Company concept and its evidence limitations", () => {
    const project = independentProjects.find(({ name }) => name === "Urban Company Repeat Booking");
    expect(project?.href).toBe("https://dist-pink-one-67.vercel.app/");
    expect(project?.note).toContain("not affiliated with or integrated into Urban Company");
    expect(project?.evidence).toContain("non-human-validated");
    expect(project?.evidence).toContain("No causal repeat-booking lift");
  });

  it("adds the configured Pages base path without changing local URLs", () => {
    expect(withBasePath("/assets/resume.pdf", "/pm-portfolio")).toBe("/pm-portfolio/assets/resume.pdf");
    expect(withBasePath("/assets/resume.pdf", "")).toBe("/assets/resume.pdf");
  });

  it("calculates RICE scores and rejects invalid effort or confidence", () => {
    expect(calculateRice({ reach: 1000, impact: 1, confidence: 70, effort: 2 })).toBe(350);
    expect(calculateRice({ reach: 1000, impact: 1, confidence: 70, effort: 0 })).toBeNull();
    expect(calculateRice({ reach: 1000, impact: 1, confidence: 101, effort: 2 })).toBeNull();
  });

  it("re-ranks opportunities when their assumptions change", () => {
    const options: PrioritizationOption[] = [
      { id: "first", name: "First", reach: 100, impact: 1, confidence: 50, effort: 2, moscow: "Should" },
      { id: "second", name: "Second", reach: 100, impact: 1, confidence: 50, effort: 1, moscow: "Could" },
    ];
    expect(rankByRice(options).map(({ id }) => id)).toEqual(["second", "first"]);
    options[0].reach = 1000;
    expect(rankByRice(options).map(({ id }) => id)).toEqual(["first", "second"]);
  });

  it("estimates cost from explicit token and pricing assumptions", () => {
    expect(estimateMonthlyCost({
      users: 1000,
      queriesPerUser: 20,
      inputTokens: 700,
      outputTokens: 250,
      inputPricePerMillion: 0.5,
      outputPricePerMillion: 1.5,
    })).toBe(14.5);
    expect(estimateMonthlyCost({
      users: -1,
      queriesPerUser: 20,
      inputTokens: 700,
      outputTokens: 250,
      inputPricePerMillion: 0.5,
      outputPricePerMillion: 1.5,
    })).toBeNull();
  });

  it("computes classification metrics from a confusion matrix", () => {
    const metrics = calculateBinaryMetrics({
      truePositive: 72,
      falsePositive: 8,
      falseNegative: 12,
      trueNegative: 108,
    });
    expect(metrics?.accuracy).toBe(0.9);
    expect(metrics?.precision).toBe(0.9);
    expect(metrics?.recall).toBeCloseTo(72 / 84);
    expect(metrics?.f1).toBeCloseTo(0.8780487805);
    expect(calculateBinaryMetrics({
      truePositive: 0,
      falsePositive: 0,
      falseNegative: 0,
      trueNegative: 0,
    })).toBeNull();
  });
});
