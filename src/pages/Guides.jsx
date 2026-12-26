import { modelGroups, agentCategories } from '../data/services.js';
import OfferList from '../components/OfferList.jsx';
import { germanPage } from './German.jsx';
import { Solution, solutions } from './Solutions.jsx';

// Examples describe possible pilots, never completed client work.
const choices = {
  models: [
    'Should I train a model or use my existing documents?',
    'If the answer changes every time a handbook changes, start by retrieving the current passage. If the task stays the same but the output is inconsistent, try reviewed examples and compare fine-tuning against the simpler approach.',
    'Hold back a set of service notes. Check how often each model extracts the right fault code, flags missing details and avoids inventing a part number.',
  ],
  agents: [
    'Which task should an agent handle first?',
    'Choose a task with a clear finish and a way to check the answer. An order lookup can start with read-only access. A person can still check the draft before it reaches the customer.',
    'Test a valid order, a missing number and an order belonging to someone else. Only the first should produce a status. The other two need clarification or escalation.',
  ],
  systems: [
    'When does a workflow need several agents?',
    'Separate steps when they need different sources, permissions or reviewers. A document reader can extract invoice details while a second step checks the purchase order. A mismatch goes to a person.',
    'Run the same invoice twice. Check that the second run creates no duplicate work, then change one quantity and check that a reviewer sees the difference.',
  ],
  assistants: [
    'How should an assistant handle a missing answer?',
    'An assistant can point to a source when it finds a current policy. When two versions conflict or the user lacks access, it should pause and explain who can resolve the question.',
    'Ask the same policy question in each supported language. Compare the cited edition, the answer and the handoff when the relevant section is missing.',
  ],
};

const services = [{
  interest: 'models', name: 'Custom language models, RAG and fine-tuning',
  lead: 'Choose between adapting an existing model, retrieving trusted information and training from scratch. Compare the options on one task before committing to a training plan.',
  columns: modelGroups,
  example: 'A service-note reader. Turns a technician’s notes into a structured record and flags missing fields.',
}, ...agentCategories].map(s => ({ ...s, path: '/services/' + s.interest + '/' }));

const nav = [
  ['/services/', 'Services'], ['/work/', 'Examples'], ['/process/', 'Process'],
  ['/projects/', 'Project brief'], ['/innovation/', 'Experiments'], ['/about/', 'About'], ['/contact/', 'Contact'],
];

function SolutionLinks() {
  return <section className="use-cases" id="solutions">
    <h2>What do you want to automate?</h2>
    <ul>{solutions.map(item => <li key={item.path}><a href={item.path}>{item.title}</a></li>)}</ul>
  </section>;
}

function ServiceIndex({ examples = false }) {
  return <div className="directory">{services.map(s =>
    <article key={s.path}><h2><a href={s.path}>{s.name}</a></h2>
      <p>{examples ? s.example : s.lead}</p>
      {examples && <p><strong>How to check it. </strong>{choices[s.interest][2]}</p>}
    </article>)}</div>;
}

function Service({ service }) {
  const [question, answer, test] = choices[service.interest];
  const project = solutions.find(item => item.interest === service.interest);
  return <>
    <section className="decision"><div><h2>{question}</h2><p>{answer}</p>
      <p className="example-link">Pilot guide · <a href={project.path}>{project.title}</a></p></div>
      <aside><h2>Sample pilot check</h2><p>{test}</p></aside></section>
    {service.interest === 'models' && <section className="pilot">
      <h2>What do I need for an LLM fine-tuning quote?</h2>
      <ol>
        <li><h3>Show the expected output</h3><p>Use a fictional note such as “Pump P7 stopped. Cause unknown.” The record should show equipment ID P7, status stopped and a blank fault code.</p></li>
        <li><h3>Describe the training data</h3><p>Estimate how many examples a specialist has checked, which languages you need and where the model must run. Keep customer records out of the brief.</p></li>
        <li><h3>Define a passing result</h3><p>Set a limit on invented fault codes. Test the original and fine-tuned models on the same unseen notes. If both pass, compare review time and running cost.</p></li>
      </ol>
    </section>}
    {service.interest === 'systems' && <section className="pilot">
      <h2>What should an AI workflow automation pilot cover?</h2>
      <ol>
        <li><h3>Map the work and approvals</h3><p>Choose one recurring process, such as a supplier onboarding request. List its trigger, required documents, systems, expected output, monthly volume and the person who approves an exception.</p></li>
        <li><h3>Test an interrupted run</h3><p>Suppose the supplier record was created but the document upload timed out. Keep the request reference and completed step. Check for the existing record before resuming; leave uncertain results for a reviewer instead of creating another supplier.</p></li>
        <li><h3>Agree on a handover</h3><p>Compare completion time and reviewer effort with the manual process. Ask for a test report showing where work stopped, which steps can be retried and who handles unresolved cases. Identify any separate integration and running costs before agreeing on a wider rollout.</p></li>
      </ol>
    </section>}
    {service.columns.map(group => <section key={group.title} className="service-row">
      <h2>{group.title}</h2><OfferList services={group.services} />
    </section>)}
    <p className="related">Compare <a href="/services/">all four approaches</a> or <a href={'/?interest=' + service.interest + '#brief'}>request a project quote</a>.</p>
  </>;
}

function Notes({ items }) {
  return <div>{items.map(([q, a]) => <section className="note" key={q}><h2>{q}</h2><p>{a}</p></section>)}</div>;
}

export const guides = [
  ...services.map(s => ({
    path: s.path, title: s.name, description: s.lead, type: 'Service', interest: s.interest,
    content: <Service service={s} />,
  })),
  ...solutions.map(item => ({
    path: item.path, title: item.title, description: item.description, interest: item.interest,
    content: <Solution item={item} service={services.find(s => s.interest === item.interest)} />,
  })),
  germanPage,
  {
    path: '/services/', title: 'AI engineering services', type: 'CollectionPage',
    description: 'Compare four ways to build with QUETAX. Start with what your team needs to do, then look at the specific capabilities and tests for each approach.',
    content: <><SolutionLinks /><ServiceIndex /></>,
  },
  {
    path: '/work/', title: 'What could a pilot look like?',
    description: 'Explore four illustrative projects and the tests you could use to judge them. These examples describe design choices and carry no client performance claims.',
    content: <><ServiceIndex examples /><SolutionLinks /></>,
  },
  {
    path: '/projects/', title: 'Plan your first project',
    description: 'Write a short project brief with a representative input, the expected output and one situation where a person should take over.',
    content: <><Notes items={[
      ['Who does the work today?', 'Name the role and the step that takes time. For example, a support reviewer checks the latest order status before drafting a reply.'],
      ['What can the system use?', 'List approved sources and actions. A sample brief might allow the order lookup and a saved draft while reserving all customer messages for a person.'],
      ['How will you decide?', 'Choose a test set, identify the mistakes that would rule out release and record the current manual effort for comparison.'],
    ]}/><p>See <a href="/work/">four worked examples</a> before writing your brief.</p></>,
  },
  {
    path: '/process/', title: 'From a sample to a pilot',
    description: 'See how to define a useful outcome, test it against today’s process and decide when to connect a pilot to your business systems.',
    content: <Notes items={[
      ['Define the boundary', 'Agree who will use the result, which data is permitted and which decisions require a person. Write down one correct answer and one example the system should decline.'],
      ['Compare approaches', 'Run the same held-out examples through the current process and a proposed alternative. Review the errors alongside speed and cost. Keep a simpler approach if it meets the goal.'],
      ['Connect gradually', 'Start with a limited workflow. Test permissions, duplicate requests and interruptions. Identify who can pause the integration, how to roll it back and which events to review.'],
    ]}/>,
  },
  {
    path: '/innovation/', title: 'Which approach is worth testing?',
    description: 'Compare practical experiments for changing knowledge, inconsistent model output or a task that needs access to another system.',
    content: <Notes items={[
      ['The answer keeps changing', 'Try a lookup against the current source. Ask a question, update the source and ask again. Check that the answer and the citation both change.'],
      ['The format keeps changing', 'Try a fixed output format and reviewed examples. Compare it with fine-tuning on unseen inputs, including a case where an important field is missing.'],
      ['The answer needs an action', 'Give a test agent read-only access to one tool. Simulate a timeout and an access denial. Check that it describes the failure accurately and leaves the record untouched.'],
    ]}/>,
  },
  {
    path: '/about/', title: 'About QUETAX', type: 'AboutPage',
    description: 'QUETAX builds language models, software agents, coordinated workflows and conversational assistants around the tasks people do at work.',
    content: <Notes items={[
      ['What can a project include?', 'Work can span data preparation, model selection, application integration, testing, deployment and monitoring. The starting point is a sample task and the people responsible for its outcome.'],
      ['Where should we start?', <>Browse the <a href="/services/">service catalogue</a> if you know the capability you need. Otherwise, choose an <a href="/work/">example</a> and describe what would change for your team.</>],
    ]}/>,
  },
  {
    path: '/contact/', title: 'Contact QUETAX', type: 'ContactPage',
    description: 'Describe the task, who needs it and how you would judge the result. Use a fictional example and leave out passwords, customer records and confidential files.',
    content: <Notes items={[
      ['Email', <a href="mailto:contact@quetax.com">contact@quetax.com</a>],
      ['WhatsApp', <><a href="https://wa.me/916369078235">+91 63690 78235</a> opens WhatsApp. Review your message there before sending.</>],
      ['Prepare a brief', <>Use the <a href="/projects/">project questions</a> or open the <a href="/#brief">guided enquiry form</a> to prepare an email or WhatsApp draft.</>],
    ]}/>,
  },
];

export function Guide({ page }) {
  const de = page.lang === 'de';
  const brief = page.interest ? '/?interest=' + page.interest + '#brief'
    : de ? '#anfrage' : page.path === '/contact/' ? '/#brief' : '/contact/';
  return <div className="guide">
    <a className="skip" href="#main">{de ? 'Zum Inhalt' : 'Skip to content'}</a>
    <header><a className="wordmark" href="/"><img src="/quetax-mark-112.png" width="44" height="44" alt="" /> QUETAX</a>
      {page.path === '/services/' ? <a href={germanPage.path} hrefLang="de" lang="de">Deutsch</a>
        : <a href="/services/" hrefLang="en" lang="en">{de ? 'English' : 'All services'}</a>}
      <a className="pill" href={brief}>{de ? 'Projekt anfragen' : 'Start a project'}</a></header>
    <main id="main">
      <div className="intro"><p className="eyebrow">QUETAX &nbsp; / &nbsp; {de ? 'KI-Entwicklung' : 'AI Engineering'}</p>
        <h1>{page.title}</h1><p>{page.description}</p></div>
      {page.content}
    </main>
    <footer>{de ? <a href="/services/" hrefLang="en">Alle Leistungen auf Englisch</a> :
      <nav aria-label="Explore QUETAX">{nav.map(([path, label]) =>
        <a key={path} href={path} aria-current={path === page.path ? 'page' : undefined}>{label}</a>)}
        <a href={germanPage.path} hrefLang="de" lang="de">Deutsch</a></nav>}
      <a href="mailto:contact@quetax.com">contact@quetax.com</a></footer>
  </div>;
}
