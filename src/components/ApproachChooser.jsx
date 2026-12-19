import { useState } from 'react';

const approaches = {
  knowledge: {
    title: 'Answer from current documents.',
    description: 'Build a private policy-answer API for your support desk. Retrieval-augmented generation (RAG) finds the relevant clause in an approved manual so staff can check the answer. When a policy changes, update the source and test the citation.'
  },
  behavior: {
    title: 'Teach a repeatable task.',
    description: 'Fine-tune a model on reviewed examples when your team needs a consistent output, such as converting technician notes into service records. Compare it with a simpler prompt on examples the model has never seen.'
  },
  foundation: {
    title: 'Design a new foundation model.',
    description: 'Start with a feasibility review of the data you can use, the compute you can support and the tasks that justify a new architecture. A pilot can test the tokenizer and training plan before a larger commitment.'
  }
};

const tabs = [
  ['knowledge', 'Use my knowledge'],
  ['behavior', 'Learn a task'],
  ['foundation', 'Train from scratch'],
];

export default function ApproachChooser() {
  const [selected, setSelected] = useState('knowledge');
  const choice = approaches[selected];

  return (
    <section className="wrap choice" id="approach">
      <div className="choice-head">
        <p className="eyebrow line-label">Choosing an approach</p>
        <h2>Start with what your<br />model <em>needs to do.</em></h2>
      </div>
      <div className="choice-right">
        <div className="choice-tabs" aria-label="Model requirements">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}>{label}</button>
          ))}
        </div>
        <div className="choice-result" aria-live="polite">
          <h3>{choice.title}</h3>
          <p>{choice.description}</p>
        </div>
      </div>
    </section>
  );
}

