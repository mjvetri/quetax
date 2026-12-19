import { useState } from 'react';

const approaches = {
  knowledge: {
    title: 'Answer from current documents.',
    description: 'Use retrieval-augmented generation (RAG) to find relevant passages in approved documents, then give staff an answer they can check against its source.',
    fit: 'Your source material changes often or answers need to be traceable.'
  },
  behavior: {
    title: 'Teach a repeatable task.',
    description: 'Fine-tune a model on reviewed examples when a prompt alone cannot produce a consistent result, such as turning technician notes into service records.',
    fit: 'You have examples of the task and a clear way to judge the output.'
  },
  foundation: {
    title: 'Design a new foundation model.',
    description: 'Start by checking the data, compute and evaluation plan. A small feasibility study can test the training approach before a larger commitment.',
    fit: 'Existing models cannot meet an important requirement and you can support a larger training effort.'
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
        <div className="choice-tabs" role="group" aria-label="Choose what your model needs to do">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(key)}>{label}</button>
          ))}
        </div>
        <div className="choice-result" aria-live="polite">
          <p className="eyebrow">A good fit when</p>
          <h3>{choice.title}</h3>
          <p>{choice.description}</p>
          <p className="choice-fit">{choice.fit}</p>
        </div>
      </div>
    </section>
  );
}

