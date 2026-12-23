// Illustrative inputs and acceptance criteria for a buyer's first pilot.
export const solutions = [
  {
    path: '/solutions/lead-qualification/', interest: 'agents',
    title: 'AI lead qualification and CRM integration',
    description: 'Turn a website enquiry into a sales brief. QUETAX can build an AI sales agent that checks for missing details, finds the right owner and prepares the next step for review.',
    question: 'Which enquiries should reach sales?',
    answer: 'Start with the criteria your sales team already uses. Capture the business problem, timing and requested action. Route explicit demo requests to a person. Ask one useful follow-up when a detail is missing. Keep support requests in the service queue.',
    sample: '“We need to connect two stores to one order system by June. Could we see how returns would work?”',
    result: 'The buyer has a project and a target date. A salesperson still needs to know which platforms the stores use.',
    worksheet: {
      title: 'How would you score and route this B2B lead?',
      intro: 'In this example, give one point each for a clear need, a target date and a demo request. Send support issues directly to the support team.',
      rows: [
        ['Lead score', '3 out of 3. The buyer wants an order integration by June and a demo of returns.'],
        ['CRM owner', 'Keep the existing owner if the contact is known. Otherwise, route the enquiry to the integrations team.'],
        ['Next action', 'Leave the budget blank. Ask “Which platforms do the two stores use?” A salesperson reviews the draft before it goes out.'],
      ],
    },
    checks: [
      ['A repeat enquiry', 'Match the contact against the CRM. Attach the new request to the right conversation and keep the current owner. Flag uncertain matches.'],
      ['An ambiguous enquiry', 'If a visitor asks for help with a past order, hand it to support. Check how often the agent misroutes these requests.'],
      ['A meeting request', 'Check the time zone and calendar availability. Draft an invitation for review and keep the lead unbooked until the calendar confirms.'],
    ],
    measure: 'Compare routing accuracy, duplicate records and time to a human response. Count sales-accepted enquiries and meetings held separately.',
    scope: 'List your enquiry channels, CRM, assignment rules and monthly volume. Include a fictional enquiry your team would accept and one it would decline.',
    action: 'Plan a sales agent',
  },
  {
    path: '/solutions/document-qa/', interest: 'models',
    title: 'Enterprise document Q&A with source citations',
    description: 'QUETAX builds document assistants that answer questions from approved files and link to the supporting page. Plan a retrieval-augmented generation (RAG) pilot for your knowledge base.',
    question: 'Can a chatbot answer from our private PDFs?',
    answer: 'Yes, if the system can identify the reader and retrieve only pages that person may see. A retrieval service finds relevant passages before the model writes the answer. Keep the source title, edition and page number alongside each passage so a reviewer can check the result.',
    sample: 'A fictional manual says “Inspect filter A every 90 days” on page 12. A technician asks when to replace it.',
    result: 'Quote the inspection interval with the manual link. Explain that the excerpt gives no replacement interval and refer the question to maintenance.',
    worksheet: {
      title: 'How would you score a RAG answer?',
      intro: 'Suppose the assistant says “Replace the filter every 90 days” and links to page 12. A reviewer can score the same reply on three separate checks.',
      rows: [
        ['Answer accuracy', 'Fail. The reply confuses inspection with replacement.'],
        ['Citation support', 'Fail. The link opens the right page, but the passage does not support the replacement advice.'],
        ['Handling missing information', 'Fail. A passing answer would state that the replacement interval is missing and direct the technician to maintenance.'],
      ],
    },
    checks: [
      ['A revised or withdrawn handbook', 'Replace a policy with a newer edition, then remove another policy from the approved collection. Check that the assistant cites the new edition and stops using withdrawn passages, including from cached answers, within the agreed update window.'],
      ['A restricted file', 'Ask the same question under two roles. Then remove access from the permitted role and repeat the test. A restricted reader must receive neither a quote nor a title from the protected document.'],
      ['A scanned table', 'Compare the extracted value, unit and row label with the original page. Route unclear scans to review.'],
    ],
    measure: 'Score answer accuracy and citation accuracy independently. Track missing answers and reject any release that exposes restricted content.',
    scope: 'Estimate the file count, languages, scanned pages and permission groups. Name the source systems, who approves updates, how quickly changes must appear and who checks a failed sync. For a comparable pilot quote, agree on one document collection, a set of questions with expected passages, and a report showing which answers, citations and access tests passed. Include one invented question and the passage that answers it.',
    action: 'Scope a document assistant',
  },
  {
    path: '/solutions/invoice-matching/', interest: 'systems',
    title: 'Invoice matching and exception handling',
    description: 'QUETAX can connect invoice extraction to purchase orders and goods receipts. Give accounts payable a review queue with the exact lines that need attention.',
    question: 'Which checks need AI?',
    answer: 'Use extraction to read different supplier layouts. Apply fixed rules for quantities, prices and tolerances. A three-way match compares the invoice with both the purchase order and the receiving record. A missing receipt should leave the item open.',
    sample: 'A supplier invoices 12 units. The purchase order lists 12 but the warehouse confirms receipt of 10.',
    result: 'Show a two-unit difference, link the receiving record and send the line to the designated reviewer. Leave payment and posting decisions with the authorised team.',
    worksheet: {
      title: 'What does an invoice matching pilot deliver?',
      intro: 'Start with a read-only test batch. For the fictional 12-unit invoice and 10-unit receipt, the pilot should produce three reviewable outputs.',
      rows: [
        ['Comparison record', 'Show invoice, order and receipt quantities on the same line. Record the two-unit difference and the document references used.'],
        ['Exception queue', 'Mark the difference unresolved and identify who checks it. If a receipt is missing, record that separately and wait for the receiving record.'],
        ['Pilot handover', 'Review the matching rules, examples that failed and the test results with accounts payable. Agree which ERP actions require a person before any write access is considered.'],
      ],
    },
    checks: [
      ['The same invoice arrives twice', 'Resend it with a different file name. Look up the supplier and invoice number before creating a second record.'],
      ['The units differ', 'Test a carton on an invoice against individual units on an order. Only apply a conversion that purchasing has approved.'],
      ['The ERP is unavailable', 'Keep the work pending, preserve the original reference and check for an existing record after the connection returns.'],
    ],
    measure: 'Compare field accuracy, missed differences, false alarms and reviewer time per invoice against the existing manual process.',
    scope: 'Estimate monthly invoice volume and typical line count. Name your ERP, receipt source and supplier formats, and explain the matching tolerances and review roles. Tell us whether a test export or an approved integration is available. Start with a fictional invoice, order and receipt.',
    action: 'Plan an invoice workflow',
  },
  {
    path: '/solutions/voice-booking/', interest: 'assistants',
    title: 'AI voice assistant for appointment booking',
    description: 'QUETAX can build a phone assistant that checks available times, captures callback requests and transfers difficult calls to your team in the languages you choose.',
    question: 'How can a voice assistant avoid double bookings?',
    answer: 'Use one scheduling system as the source of availability. Read the date, time and time zone back to the caller. Recheck the slot at confirmation and wait for a booking reference before telling the caller it is reserved.',
    sample: '“Can you move my appointment to next Friday afternoon? I will be calling from Berlin.”',
    result: 'Verify the caller, confirm the calendar date and use Berlin local time. Keep the original appointment if the replacement cannot be secured.',
    checks: [
      ['Two callers want one slot', 'Simulate a competing reservation. Offer a second time only after the calendar reports the first is unavailable.'],
      ['A caller changes language', 'Test names, dates and number corrections in each language. When the assistant is unsure, ask for confirmation or offer a person.'],
      ['The call drops', 'Check the booking reference before retrying. With permission, pass a callback request and the unresolved question to the team.'],
    ],
    measure: 'Count confirmed bookings, incorrect times, duplicate appointments and successful human transfers. Review results separately for each language.',
    scope: 'Tell us which phone service, scheduling tool and languages you use, typical call volume and when a person is available to take over.',
    action: 'Discuss a voice assistant',
  },
];

export function Solution({ item, service }) {
  return <>
    <section className="decision">
      <div><h2>{item.question}</h2><p>{item.answer}</p></div>
      <aside><h2>Example scenario</h2><p>{item.sample}</p><p>{item.result}</p></aside>
    </section>
    {item.worksheet && <section className="note">
      <h2>{item.worksheet.title}</h2>
      <div>
        <p>{item.worksheet.intro}</p>
        <dl className="pilot-review">{item.worksheet.rows.map(([label, value]) =>
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        )}</dl>
      </div>
    </section>}
    <section className="pilot">
      <h2>Three tests for a pilot</h2>
      <ol>{item.checks.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <p><strong>What to measure. </strong>{item.measure}</p>
    </section>
    <section className="note">
      <h2>What affects the quote?</h2>
      <div><p>{item.scope} Use fictional data only.</p>
        <a className="pill" href={'/?interest=' + item.interest + '#brief'}>{item.action}</a>
      </div>
    </section>
    <p className="related">Explore <a href={service.path}>{service.name}</a> or <a href="/contact/">contact QUETAX directly</a>.</p>
  </>;
}
