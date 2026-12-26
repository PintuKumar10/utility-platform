import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TOOLS, getTool } from '../registry/tools';
import { toolComponents } from '../registry/toolLoaders';
import IncomeTaxCalculator from '../tools/calculators/IncomeTaxCalculator';

describe('tool registry', () => {
  it('has 190 unique tool ids with metadata and lazy components', () => {
    expect(TOOLS).toHaveLength(190);
    const ids = TOOLS.map(t => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const tool of TOOLS) {
      expect(tool.name.length).toBeGreaterThan(0);
      expect(tool.description.length).toBeGreaterThan(0);
      expect(tool.category).toMatch(/^(image|pdf|developer|calculators|text|qr)$/);
      expect(tool.howTo, `missing howTo for ${tool.id}`).toBeDefined();
      expect(tool.howTo!.length).toBeGreaterThanOrEqual(2);
      expect(tool.howTo!.every(s => typeof s === 'string' && s.trim().length > 0)).toBe(true);
      expect(toolComponents[tool.id], `missing component for ${tool.id}`).toBeDefined();
      expect(getTool(tool.id)).toBe(tool);
    }
    expect(Object.keys(toolComponents)).toHaveLength(TOOLS.length);
  });
});

describe('IncomeTaxCalculator UI', () => {
  it('shows zero tax for 12L salary and updates for 20L', () => {
    render(<IncomeTaxCalculator />);
    expect(screen.getByText(/India FY 2025-26 New Tax Regime/)).toBeInTheDocument();
    expect(screen.getAllByText('₹ 0')).toHaveLength(3); // income tax, cess, total
    expect(screen.getAllByText(/Rebate u\/s 87A/).length).toBeGreaterThan(0);

    const salary = screen.getByLabelText('Annual salary income (₹)');
    fireEvent.change(salary, { target: { value: '2000000' } });
    expect(screen.getByText(/₹ 1,92,400/)).toBeInTheDocument();
  });
});
