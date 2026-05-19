export function getTemplates(req, res) {
  res.json([
    {
      type: 'First WhatsApp',
      when: 'Hour 0 outreach',
      text: 'Hi {candidate}, you had earlier confirmed interest for {company} {round}. Please schedule here: {link}. Reply 1=will schedule today, 2=need more time, 3=link issue, 4=not interested.'
    },
    {
      type: 'Reminder',
      when: 'Hour 3 / no booking',
      text: 'Gentle reminder to schedule your interview here: {link}. It takes less than a minute.'
    },
    {
      type: 'Proof Request',
      when: 'Candidate says scheduled',
      text: 'Please share Calendly confirmation screenshot or calendar invite so we can verify.'
    },
    {
      type: 'Final Closure',
      when: 'No response after final attempt',
      text: 'We could not complete scheduling. We will pause this for now. Reply if you want to reopen.'
    }
  ]);
}
