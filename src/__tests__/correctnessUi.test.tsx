import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import EmiCalculator from '../tools/calculators/EmiCalculator';
import LoanCalculator from '../tools/calculators/LoanCalculator';
import SalaryCalculator from '../tools/calculators/SalaryCalculator';
import WordScramble from '../tools/text/WordScramble';
import WordFrequency from '../tools/text/WordFrequency';
import XmlFormatter from '../tools/developer/XmlFormatter';
import HtmlFormatter from '../tools/developer/HtmlFormatter';

describe('calculator UI regressions', () => {
  it('EmiCalculator shows a validation error for zero tenure', () => {
    render(<EmiCalculator />);
    fireEvent.change(screen.getByLabelText(/Tenure \(years\)/), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: 'Calculate EMI' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Tenure must be greater than 0/);
    expect(screen.queryByText(/Infinity|NaN/)).not.toBeInTheDocument();
  });

  it('LoanCalculator shows a validation error for zero tenure', () => {
    render(<LoanCalculator />);
    fireEvent.change(screen.getByLabelText(/Tenure \(years\)/), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: 'Calculate' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Tenure must be greater than 0/);
    expect(screen.queryByText(/Infinity|NaN/)).not.toBeInTheDocument();
  });

  it('SalaryCalculator deducts employee PF once', () => {
    render(<SalaryCalculator />);
    expect(screen.getByText('₹ 90,200')).toBeInTheDocument();
  });
});

describe('text and markup tool UI regressions', () => {
  it('WordScramble terminates on repeated-letter words', () => {
    render(<WordScramble />);
    const [input] = Array.from(document.querySelectorAll('textarea'));
    fireEvent.change(input, { target: { value: 'aaa' } });
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'Scramble' }))).not.toThrow();
    const out = document.querySelectorAll('textarea')[1];
    expect(out.value).toBe('aaa');
  });

  it('WordFrequency counts prototype-like words correctly', () => {
    render(<WordFrequency />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'constructor constructor hello' } });
    expect(screen.getByText('constructor')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByText(/function Object/)).not.toBeInTheDocument();
  });

  it('XmlFormatter escapes attribute quotes', () => {
    render(<XmlFormatter />);
    const [input] = Array.from(document.querySelectorAll('textarea'));
    fireEvent.change(input, { target: { value: `<root><a title='say "hi"'/></root>` } });
    fireEvent.click(screen.getByRole('button', { name: 'Format' }));
    expect(document.querySelectorAll('textarea')[1].value).toContain('title="say &quot;hi&quot;"');
  });

  it('HtmlFormatter escapes attribute quotes and text', () => {
    render(<HtmlFormatter />);
    const [input] = Array.from(document.querySelectorAll('textarea'));
    fireEvent.change(input, { target: { value: `<div title='say "hi"'>a & b</div>` } });
    fireEvent.click(screen.getByRole('button', { name: 'Format' }));
    const out = document.querySelectorAll('textarea')[1].value;
    expect(out).toContain('title="say &quot;hi&quot;"');
    expect(out).toContain('a &amp; b');
  });
});
