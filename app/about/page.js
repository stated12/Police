import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "About us" };

export default function About() {
  return (
    <div className="narrow">
      <h1>About us</h1>
      <p>{site.name} is a private centre for learning in police leadership, safety and public service. Our idea is simple: learn, train and lead.</p>
      <p>We offer self-paced online courses for police aspirants, serving personnel who want to refresh their knowledge, private security professionals, students of law and criminology, and citizens interested in public safety.</p>
      <h2>What we focus on</h2>
      <ul>
        <li>Advanced training and skill development</li>
        <li>Law, ethics and public safety</li>
        <li>Modern policing and forensic technologies</li>
        <li>Leadership and crisis management</li>
      </ul>
      <h2>Our founder</h2>
      <img className="portrait" src="/founder.jpg" alt="Avdhesh Kumbhar" />
      <h3>Avdhesh Kumbhar</h3>
      <p>Founder of {site.name} and founder of ISTS Think Tank, the India Strategic Technology &amp; Security Institute, which works through research, dialogue and impact.</p>
      <p><a href="https://iststhinktank.org" rel="noopener" target="_blank">iststhinktank.org</a></p>
      <h2>Our lead mentor</h2>
      <p>Bhavabhai Patel guides the academy as Lead Mentor. <Link href="/mentor">Meet the lead mentor</Link>.</p>
      <p><strong>{site.motto}</strong></p>
    </div>
  );
}
