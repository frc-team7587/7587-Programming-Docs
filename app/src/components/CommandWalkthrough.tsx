import { useState } from 'react';

export default function CommandWalkthrough({ platform }: { platform: 'Kraken' | 'REV' }) {
  const [step, setStep] = useState(0);
  const steps = [
    { button: 'Up', command: 'Waiting for A', volts: 0, action: 'Press A' },
    { button: 'Down', command: 'Scheduled: start action runs once', volts: 1.2, action: 'Keep holding A' },
    { button: 'Held', command: 'Still scheduled: the previous request continues', volts: 1.2, action: 'Release A' },
    { button: 'Up', command: 'Canceled: end action sends zero', volts: 0, action: 'Reset exercise' },
  ];
  const state = steps[step];
  const output = platform === 'REV'
    ? `motor.setVoltage(${state.volts})`
    : `motor.setControl(request.withOutput(${state.volts}))`;

  return (
    <section className="lesson-quiz" aria-label="Controller binding simulator">
      <div aria-live="polite" aria-atomic="true">
        <p><strong>A button</strong> · {state.button}</p>
        <p><strong>Command</strong> · {state.command}</p>
        <p><strong>Output request</strong> · {state.volts} V</p>
        <code>{step === 0 ? 'No command has run yet' : output}</code>
      </div>
      <p><button type="button" className="header-link"
        onClick={() => setStep((step + 1) % steps.length)}>{state.action}</button></p>
    </section>
  );
}
