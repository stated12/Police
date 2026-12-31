export const metadata = { title: "Lead Mentor: Bhavabhai Patel" };

// Add only verified facts (service history, rank, years, qualifications, awards), with his approval.
const credentials = [];

export default function Mentor() {
  return (
    <div className="narrow">
      <h1>Bhavabhai Patel</h1>
      <p className="tag">Lead Mentor</p>
      <p>Bhavabhai Patel is the Lead Mentor of the academy, guiding learners in its focus areas: skill development, law and ethics, modern policing, and leadership and crisis management.</p>
      {credentials.length > 0 && <ul>{credentials.map((c) => <li key={c}>{c}</li>)}</ul>}
    </div>
  );
}
