const companies = [
  ['Google', 'Sundar Pichai', 'sundar@google.com'],
  ['Google', 'Eric', 'eric@google.com'],
  ['Tesla', 'Elon', 'elon@tesla.com'],
  ['FB', 'Mark', 'mark@fb.com'],
  ['Reliance', 'Mukesh', 'mukesh@reliance.com']
];

const rounds = ['Round1', 'Round1', 'Round2', 'Round3'];

export function createSampleCases(count = 80) {
  const now = new Date();
  const cases = [];

  for (let i = 1; i <= count; i += 1) {
    const [company, interviewer, interviewerEmail] = companies[(i - 1) % companies.length];
    const ageHours = [2, 8, 16, 20, 26][(i - 1) % 5];
    const addedOn = new Date(now.getTime() - ageHours * 60 * 60 * 1000);
    const round = rounds[(i - 1) % rounds.length];

    cases.push({
      requestId: i,
      company,
      interviewer,
      interviewerEmail,
      candidate: ['Chetan', 'Neha', 'Rohit', 'Pooja', 'Aman'][i % 5],
      candidateEmail: `candidate${i}@weekday.works`,
      candidatePhone: `99202644${String(i).padStart(2, '0')}`,
      schedulingMethod: 'Round1: <calendly_link>\nRound2: <calendly_link>\nRound 3: <calendly_link>',
      round,
      calendlyLink: '<calendly_link>',
      addedOn,
      owner: i % 2 === 0 ? 'Shyam' : 'Ram',
      currentStatus: 'New',
      intentCategory: 'Unknown',
      proofStatus: 'Not Required Yet',
      proofType: 'Not Available',
      attempts: 0,
      exceptionFlag: ageHours >= 18,
      exceptionType: ageHours >= 18 ? 'SLA Red Zone Without Progress' : ''
    });
  }

  return cases;
}
