import { useState } from 'react';

type QuizProps = {
  question: string;
  options: string[];
  correct: number;
};

// Use a zero-based index for the correct answer (0 is the first option).
export default function Quiz({ question, options, correct }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <section className="lesson-quiz">
      <h3>{question}</h3>
      <div className="quiz-options">
        {options.map((option, index) => (
          <button type="button" key={index} className="header-link"
            aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {option}
          </button>
        ))}
      </div>
      <p role="status">{selected === null ? 'Select an answer.' : selected === correct ? 'Correct!' : 'Try again.'}</p>
    </section>
  );
}
