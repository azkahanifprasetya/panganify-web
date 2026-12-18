import { defaultContent } from '../contentDefaults.js';
export default function FAQ() {
  const { faq } = defaultContent;
  return <section id="faq"><div className="wrap"><div className="heading"><div className="eyebrow">04 / FAQ</div><h2>Pertanyaan umum.</h2></div><div className="faq">{faq.map((f,i)=><details key={i}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></div></section>;
}
