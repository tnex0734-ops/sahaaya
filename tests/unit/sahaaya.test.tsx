import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';
import { GUIDANCE_STEPS } from '../../src/data/scenarios';
import { contrastRatio } from '../../src/utils/contrast';

describe('Graphite & Calm WCAG 2.2 AA Contrast Verification', () => {
  it('meets >=4.5:1 normal text contrast and >=3:1 control border contrast', () => {
    expect(contrastRatio('#20282D', '#F3F4F2')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#20282D', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#4E5B61', '#F3F4F2')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#4E5B61', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#263A43')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#4A6B68')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#B6473D')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#94352D')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#356B57')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#6D4B14')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#182328')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FFFFFF', '#7A231C')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#6F7D83', '#FFFFFF')).toBeGreaterThanOrEqual(3.0);
  });
});

describe('Home, Fixed-Size EmergencyStatusCapsule, and In-App Guarantee', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows primary Send SOS, Help someone else, 3 bystander entries, and zero tel:/sms: links', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { name: 'Emergency help' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send SOS' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Help someone else' })).toBeInTheDocument();
    expect(container.querySelectorAll('a[href^="tel:"]')).toHaveLength(0);
    expect(container.querySelectorAll('a[href^="sms:"]')).toHaveLength(0);

    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    expect(screen.getByRole('heading', { name: 'What happened?' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Chest pain / Possible heart attack' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Road accident / Injury' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Not sure' })).toBeInTheDocument();
  });

  it('runs the 5-state non-expanding capsule in-app and persists across Back/Next navigation', () => {
    const { container } = render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chest pain / Possible heart attack' }));
    expect(screen.getByRole('heading', { name: 'Call for emergency help' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Dial 112' }));
    expect(container.querySelectorAll('a[href^="tel:"]')).toHaveLength(0);

    const capsule = screen.getByTestId('emergency-status-capsule');
    expect(capsule).toHaveTextContent('Calling 112');
    expect(capsule).not.toHaveAttribute('aria-expanded');
    expect(screen.getByRole('status')).toHaveTextContent('Demo emergency status: Calling 112.');

    // Repeated tap prevented
    const activeDial = screen.getByRole('button', { name: '112 demo call active' });
    expect(activeDial).toBeDisabled();

    act(() => vi.advanceTimersByTime(1050));
    expect(capsule).toHaveTextContent('Connected · Demo');
    expect(screen.getByRole('status')).toHaveTextContent('Connected · Demo');

    act(() => vi.advanceTimersByTime(1050));
    expect(capsule).toHaveTextContent('Location shared · Demo');

    act(() => vi.advanceTimersByTime(1050));
    expect(capsule).toHaveTextContent('Help assigned · Demo');

    act(() => vi.advanceTimersByTime(1050));
    expect(capsule).toHaveTextContent('Help on the way · Demo');

    // Navigating forward and Back preserves emergency state
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(
      screen.getByRole('heading', { name: 'Could this be a heart emergency?' }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent(
      'Help on the way · Demo',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('heading', { name: 'Call for emergency help' })).toBeInTheDocument();
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent(
      'Help on the way · Demo',
    );
  });
});

describe('Guided Heart, Adult CPR, Road Accident, Embedded Object & Not Sure Flows', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('walks responsive heart pathway with StepProgress and isolates adult CPR', () => {
    expect(GUIDANCE_STEPS.heart_rest.illustrationSrc).not.toContain('02_adult_cpr');
    expect(GUIDANCE_STEPS.heart_keep_watching.illustrationSrc).not.toContain('02_adult_cpr');

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chest pain / Possible heart attack' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dial 112' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(
      screen.getByRole('heading', { name: 'Could this be a heart emergency?' }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Check awake' }));

    fireEvent.click(screen.getByRole('button', { name: 'Yes, awake' }));
    expect(screen.getByRole('heading', { name: 'Help them rest.' })).toBeInTheDocument();
    expect(screen.getByText(/Responsive heart care · Step 1 of 3/i)).toBeInTheDocument();
    expect(screen.queryByText(/compressions/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: 'Make them comfortable.' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: 'Keep watching.' })).toBeInTheDocument();

    // Unresponsive -> breathing normally (no CPR) -> No / Only gasping (Adult CPR)
    fireEvent.click(screen.getByRole('button', { name: 'If they stop responding' }));
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    expect(
      screen.getByRole('heading', { name: 'Do not start chest compressions.' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    fireEvent.click(screen.getByRole('button', { name: 'No / Only gasping' }));
    expect(screen.getByRole('heading', { name: 'Start chest compressions.' })).toBeInTheDocument();
    expect(screen.getByText(/Adult cardiac-arrest guidance only/i)).toBeInTheDocument();
    expect(screen.getByText(/100-120 compressions per minute/i)).toBeInTheDocument();

    const beatBtn = screen.getByRole('button', { name: 'Start beat' });
    fireEvent.click(beatBtn);
    expect(beatBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: /View AED steps/i }));
    expect(screen.getByRole('heading', { name: 'Follow AED voice prompts.' })).toBeInTheDocument();
  });

  it('guides Road accident bleeding, dressing, stacking pads, and embedded object rule', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Road accident / Injury' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dial 112' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByRole('heading', { name: 'Check your surroundings.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByRole('heading', { name: 'Where is the bleeding?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Object stuck in wound' }));
    expect(
      screen.getByRole('heading', { name: 'Never remove an embedded object.' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    fireEvent.click(screen.getByRole('button', { name: 'Heavy bleeding visible' }));
    expect(screen.getByRole('heading', { name: 'Press firmly on the wound.' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Secure pad' }));
    expect(
      screen.getByRole('heading', { name: 'Keep the dressing in place.' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Bleeding starts soaking through' }));
    expect(
      screen.getByRole('heading', { name: 'Keep pressing and stack pads.' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Wound packing is not an ordinary novice step/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Stay & monitor' }));
    expect(screen.getByRole('heading', { name: 'Stay and monitor.' })).toBeInTheDocument();
  });

  it('guides Not sure entry point through scene safety and responsiveness', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Not sure' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dial 112' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByRole('heading', { name: 'Check scene safety first.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Check awake' }));
    expect(
      screen.getByRole('heading', { name: 'Are they awake and responding?' }),
    ).toBeInTheDocument();
  });
});

describe('Offline Fallback, Helper Placard, Radix AlertDialog Reset, and Wearable Honesty', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows State A, State B, Not sent honesty, AlertDialog reset guard, and Wearable channels', () => {
    render(<App />);

    // Cellular-only setup via Radix Dialog
    fireEvent.click(screen.getByRole('button', { name: /Demo setup/i }));
    fireEvent.click(screen.getByLabelText(/Internet unavailable \(Cellular only\)/i));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    fireEvent.click(screen.getByRole('button', { name: 'Send SOS' }));
    expect(screen.getByText(/Internet unavailable\. Trying another way\./i)).toBeInTheDocument();
    expect(screen.getByText(/SMS fallback requires cellular service/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Simulate 112 SMS fallback/i }));
    expect(
      screen.getByRole('button', { name: /112 SMS fallback simulated via cellular/i }),
    ).toBeInTheDocument();

    // Switch to no signal
    fireEvent.click(screen.getByRole('button', { name: /Demo setup/i }));
    fireEvent.click(screen.getByLabelText(/No connection \(Phone cannot connect\)/i));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    expect(
      screen.getByText(/We couldn't connect\. Your emergency request has not been sent\./i),
    ).toBeInTheDocument();
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent(
      'Not sent · No signal',
    );

    // Open helper placard
    fireEvent.click(screen.getByRole('button', { name: 'Ask someone nearby to call 112' }));
    expect(screen.getByRole('heading', { name: 'Please call 112 now.' })).toBeInTheDocument();

    // Open wearable channels
    fireEvent.click(screen.getByRole('button', { name: /Check independent wearable/i }));
    fireEvent.click(screen.getByRole('button', { name: /Check Bluetooth-only behaviour/i }));
    expect(
      screen.getByText(/Bluetooth-only wearable could not reach 112 without an online phone/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Simulate cellular watch 112/i }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent(
      'Watch calling 112 · Demo',
    );

    // AlertDialog confirmation when resetting active emergency
    fireEvent.click(screen.getByRole('button', { name: /Demo setup/i }));
    fireEvent.click(screen.getByRole('button', { name: /Restart demo simulation/i }));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Restart demo' }));
    expect(screen.getByRole('heading', { name: 'Emergency help' })).toBeInTheDocument();
  });
});
