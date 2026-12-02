import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';
import { GUIDANCE_STEPS } from '../../src/data/scenarios';
import { contrastRatio } from '../../src/utils/contrast';

const COMPLETED_PROFILE_JSON = JSON.stringify({
  name: 'Ramesh Kumar',
  contacts: [
    { id: 'c1', name: 'Asha Devi', phone: '+91 98765 43210' },
    { id: 'c2', name: 'Kiran Rao', phone: '+91 98111 22334' },
  ],
  conditions: 'Diabetes',
  allergies: 'Penicillin',
  healthNote: 'Hard of hearing',
  onboardingCompleted: true,
});

function setupCompletedProfile() {
  window.localStorage.setItem('sahaaya_profile_demo_v3', COMPLETED_PROFILE_JSON);
}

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

describe('3-Step Optional Onboarding, Phone Validation & Emergency Bypass', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('validates emergency contact phone numbers, supports multiple contacts, and finishes cleanly', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'What should we call you?' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Skip setup' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send SOS immediately' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Your name (optional)'), {
      target: { value: 'Lakshmi Devi' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Continue to emergency contacts' }));

    expect(screen.getByRole('heading', { name: 'Add emergency contacts' })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Contact name'), { target: { value: 'Asha' } });
    fireEvent.change(screen.getByLabelText('Phone number'), { target: { value: '123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add emergency contact' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a valid 10 to 15 digit phone number.',
    );

    fireEvent.change(screen.getByLabelText('Phone number'), {
      target: { value: '+91 98765 43210' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add emergency contact' }));

    fireEvent.change(screen.getByLabelText('Contact name'), { target: { value: 'Kiran' } });
    fireEvent.change(screen.getByLabelText('Phone number'), {
      target: { value: '+91 98111 22334' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add emergency contact' }));

    expect(screen.getByText('Asha')).toBeInTheDocument();
    expect(screen.getByText('Kiran')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: /Optional medical/i })).toBeInTheDocument();
    expect(screen.getByText(/never transmits real GPS data/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Finish setup' }));
    expect(screen.getByRole('heading', { name: 'Emergency help' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Contacts \(2\) & profile/i })).toBeInTheDocument();
  });

  it('allows immediate emergency SOS bypass directly from onboarding Step 1', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Send SOS immediately' }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent('Calling 112');
    expect(
      screen.getByRole('heading', { name: 'Emergency SOS active (Demo)' }),
    ).toBeInTheDocument();
  });
});

describe('Home, Fixed-Size 6-State Capsule, and Right-Side Contact Indicator', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setupCompletedProfile();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows 2 primary Home actions and runs the 6-state non-expanding capsule in-app with zero tel:/sms: links', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { name: 'Emergency help' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send SOS' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Help someone else' })).toBeInTheDocument();
    expect(container.querySelectorAll('a[href^="tel:"]')).toHaveLength(0);
    expect(container.querySelectorAll('a[href^="sms:"]')).toHaveLength(0);

    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    expect(screen.getByRole('heading', { name: 'What happened?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Chest pain / Possible heart attack' }));
    fireEvent.click(screen.getByRole('button', { name: 'Dial 112' }));
    expect(container.querySelectorAll('a[href^="tel:"]')).toHaveLength(0);

    const capsule = screen.getByTestId('emergency-status-capsule');
    expect(capsule).toHaveTextContent('Calling 112');
    expect(capsule).not.toHaveAttribute('aria-expanded');
    expect(screen.getByRole('button', { name: '112 demo call active' })).toBeDisabled();

    act(() => vi.advanceTimersByTime(900));
    expect(capsule).toHaveTextContent('Connected · Demo');

    act(() => vi.advanceTimersByTime(900));
    expect(capsule).toHaveTextContent('Request received · Demo');

    act(() => vi.advanceTimersByTime(900));
    expect(capsule).toHaveTextContent('Location shared · Demo');

    act(() => vi.advanceTimersByTime(900));
    expect(capsule).toHaveTextContent('Help assigned · Demo');

    act(() => vi.advanceTimersByTime(900));
    expect(capsule).toHaveTextContent('Responder on the way · Demo');

    // Persists across Next and Back navigation
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(
      screen.getByRole('heading', { name: 'Could this be a heart emergency?' }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByRole('heading', { name: 'Call for emergency help' })).toBeInTheDocument();
    expect(capsule).toHaveTextContent('Responder on the way · Demo');
  });

  it('tracks Sending -> Sent -> Delivered -> Acknowledged states in the right-side contact indicator and sheet', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Send SOS' }));

    const indicator = screen.getByTestId('emergency-contact-indicator');
    expect(indicator).toBeInTheDocument();
    fireEvent.click(indicator);

    const dialog = screen.getByRole('dialog', { name: 'Emergency contact status (Demo)' });
    expect(within(dialog).getAllByText('Sending · Demo')).toHaveLength(2);

    act(() => vi.advanceTimersByTime(900));
    expect(within(dialog).getAllByText('Sent · Demo')).toHaveLength(2);
    expect(screen.getByText('Location sent to 2 contacts · Demo')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1200));
    expect(within(dialog).getAllByText('Delivered · Demo')).toHaveLength(2);

    act(() => vi.advanceTimersByTime(1500));
    expect(within(dialog).getByText('Acknowledged · Demo')).toBeInTheDocument();
    expect(within(dialog).getByText('Delivered · Demo')).toBeInTheDocument();
  });
});

describe('Medical Safety Logic, CPR, Road Bleeding & Guided Fallback', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setupCompletedProfile();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps chest compressions strictly gated behind unresponsive + not breathing normally', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chest pain / Possible heart attack' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(
      screen.getByRole('heading', { name: 'Could this be a heart emergency?' }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: 'Keep 112 on speaker.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Check response' }));

    // Responsive path -> NO CPR
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    expect(screen.getByRole('heading', { name: 'Help them rest.' })).toBeInTheDocument();
    expect(screen.getByText(/Leave aspirin or any medication decisions/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: 'Make them comfortable.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(
      screen.getByText(/Do not perform chest compressions while awake and breathing/i),
    ).toBeInTheDocument();

    // Unresponsive -> breathing normally -> NO CPR
    fireEvent.click(screen.getByRole('button', { name: 'If they stop responding' }));
    expect(screen.getByRole('heading', { name: 'Check their breathing.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    expect(
      screen.getByRole('heading', { name: 'Do not start chest compressions.' }),
    ).toBeInTheDocument();

    // Breathing stops -> Hand placement -> Adult compressions + AED
    fireEvent.click(screen.getByRole('button', { name: 'Breathing stops or gasping starts' }));
    expect(screen.getByRole('heading', { name: 'Place your hands.' })).toBeInTheDocument();
    expect(screen.getByText(/Do not use for children or infants/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Start CPR' }));

    expect(screen.getByRole('heading', { name: 'Push hard and fast.' })).toBeInTheDocument();
    expect(screen.getByText('100–120 / min')).toBeInTheDocument();
    expect(screen.getByText('5–6 cm depth')).toBeInTheDocument();
    expect(screen.getByText('Full chest recoil')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'AED arrived: View AED steps' }));
    expect(screen.getByRole('heading', { name: 'Use an AED if available.' })).toBeInTheDocument();
  });

  it('covers road bleeding control, embedded object warning, and trained-only tourniquet caution', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Road accident / Injury' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByRole('heading', { name: 'Stay safe first.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByRole('heading', { name: 'Find the bleeding.' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Heavy bleeding visible' }));
    expect(screen.getByRole('heading', { name: 'Press firmly.' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Blood soaks through pad' }));
    expect(screen.getByRole('heading', { name: 'Add another pad on top.' })).toBeInTheDocument();
    expect(
      screen.getByText(/Tourniquet or wound packing requires trained-person/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    fireEvent.click(screen.getByRole('button', { name: 'Object stuck in wound?' }));
    expect(
      screen.getByRole('heading', { name: 'Do not remove embedded objects.' }),
    ).toBeInTheDocument();
  });

  it('never uses a step without visual illustration and routes Not Sure and Hindi/Telugu cleanly', () => {
    Object.values(GUIDANCE_STEPS).forEach((step) => {
      expect(step.illustrationSrc).toBeTruthy();
    });

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Help someone else' }));
    fireEvent.click(screen.getByRole('button', { name: 'Not sure' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('heading', { name: 'Not sure what happened?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Check response' }));
    expect(screen.getByRole('heading', { name: 'Are they responding?' })).toBeInTheDocument();

    // Switch to Hindi and Telugu on live guidance step
    fireEvent.click(screen.getByRole('button', { name: 'हिं' }));
    expect(screen.getByRole('heading', { name: 'क्या वे प्रतिक्रिया दे रहे हैं?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'తె' }));
    expect(screen.getByRole('heading', { name: 'వారు స్పందిస్తున్నారా?' })).toBeInTheDocument();
  });
});

describe('Offline Honesty Guarantee & Smartwatch Simulator', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setupCompletedProfile();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('never claims sent when offline, shows Failed contacts, helper placard, and recovers online', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Demo setup and profile' }));
    fireEvent.click(screen.getByLabelText('No connection (Phone cannot connect)'));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    fireEvent.click(screen.getByRole('button', { name: 'Send SOS' }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent(
      'Not sent · No signal',
    );
    expect(
      screen.getByText("We couldn't connect. Your emergency request has not been sent."),
    ).toBeInTheDocument();

    // Open right-side contact indicator -> Failed
    fireEvent.click(screen.getByTestId('emergency-contact-indicator'));
    const sheet = screen.getByRole('dialog', { name: 'Emergency contact status (Demo)' });
    expect(within(sheet).getAllByText('Failed · Not sent')).toHaveLength(2);
    fireEvent.click(within(sheet).getByRole('button', { name: 'Close contact status' }));

    // Helper placard
    fireEvent.click(screen.getByRole('button', { name: 'Ask someone nearby to call 112' }));
    expect(screen.getByRole('heading', { name: 'Please call 112 now.' })).toBeInTheDocument();

    // Switching back online automatically recovers shared emergency state
    fireEvent.click(screen.getByRole('button', { name: 'Demo setup and profile' }));
    fireEvent.click(screen.getByLabelText('Normal network (Data + Cellular)'));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent('Calling 112');
  });

  it('simulates cellular voice/SMS under degraded network without claiming data upload', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Demo setup and profile' }));
    fireEvent.click(screen.getByLabelText('Internet unavailable (Cellular only)'));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));

    fireEvent.click(screen.getByRole('button', { name: 'Send SOS' }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent(
      'Cellular ready · Demo',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Simulate 112 cellular voice (Demo)' }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent('Connected · Demo');
  });

  it('supports Watch SOS countdown cancel, BT relay offline failure, LTE recovery, and fall detection', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Watch simulator' }));
    expect(screen.getByLabelText('Sahaaya smartwatch simulator')).toBeInTheDocument();

    // 1. Hold/activate SOS -> cancel before 0, then trigger again -> Send SOS now -> New SOS
    fireEvent.click(screen.getByRole('button', { name: 'Hold or activate SOS on watch' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Sending SOS in 3s');
    fireEvent.click(screen.getByRole('button', { name: 'Cancel SOS' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Hold or activate SOS on watch' }));
    fireEvent.click(screen.getByRole('button', { name: 'Send SOS now' }));
    expect(screen.getByText('Calling 112 · Demo')).toBeInTheDocument();

    // Watch-native New SOS resets cleanly without leaving watch screen
    fireEvent.click(screen.getByRole('button', { name: 'New SOS' }));
    expect(
      screen.getByRole('button', { name: 'Hold or activate SOS on watch' }),
    ).toBeInTheDocument();

    // 2. Fall detection -> "I'm okay" dismisses, then trigger again -> "Call for help" starts SOS
    fireEvent.click(screen.getByRole('button', { name: 'Simulate fall-detection demo' }));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Are you okay?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: "I'm okay" }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Simulate fall-detection demo' }));
    fireEvent.click(screen.getByRole('button', { name: 'Call for help' }));
    expect(screen.getByText('Calling 112 · Demo')).toBeInTheDocument();

    // Shared state syncs when switching back to Phone
    fireEvent.click(screen.getByRole('button', { name: 'Back to phone' }));
    expect(screen.getByTestId('emergency-status-capsule')).toHaveTextContent('Calling 112');
  });

  it('shows Bluetooth relay failure when phone is offline and recovers when switched to independent LTE', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Demo setup and profile' }));
    fireEvent.click(screen.getByLabelText('No connection (Phone cannot connect)'));
    fireEvent.click(screen.getByRole('button', { name: 'Wearable / IoT emergency demo' }));

    expect(
      screen.getByText(/Bluetooth relay cannot send remote alerts while phone is offline/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Hold or activate SOS on watch' }));
    act(() => vi.advanceTimersByTime(1000));
    act(() => vi.advanceTimersByTime(1000));
    act(() => vi.advanceTimersByTime(1000));
    expect(
      screen.getByText('Bluetooth relay requires an online phone gateway.'),
    ).toBeInTheDocument();

    // Switch watch to independent LTE -> auto-recovers!
    fireEvent.click(screen.getByRole('button', { name: 'LTE' }));
    expect(screen.getByText('Calling 112 · Demo')).toBeInTheDocument();
  });
});
