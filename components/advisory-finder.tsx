"use client";

import { useRef, useState } from "react";
import { services } from "../lib/services";
import { Icon } from "./icons";

const situations = [
  { situation: "I’m shaping a new business", prompt: "Who would pay for your offer, and what would it take to deliver it once?" },
  { situation: "Our everyday work gets stuck", prompt: "Which handover regularly stalls, and who handles the work on either side?" },
  { situation: "We’re considering a new market", prompt: "What evidence would make you comfortable investing in this market?" },
  { situation: "We have a plan to implement", prompt: "Which milestone comes first, and who has the authority to move it forward?" },
];

export function AdvisoryFinder({ onDiscuss }: { onDiscuss: (service: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const service = selected === null ? null : services[selected];

  function show() {
    setSelected(null);
    dialog.current?.showModal();
  }
  function choose(index: number) {
    setSelected(index);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return <>
    <button className="btn gold" type="button" onClick={show}><Icon name="compass"/>Find my starting point</button>
    <dialog className="finder" aria-labelledby="finder-heading" ref={dialog}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current?.close();
      }}>
      <div className="finder-bar"><span><Icon name="compass"/> Advisory finder</span><button type="button" onClick={() => dialog.current?.close()} aria-label="Close advisory finder">×</button></div>
      {service && selected !== null ?
        <div className="finder-body" key="result"><p className="eyebrow">Your starting point</p><h2 id="finder-heading" tabIndex={-1} ref={heading}>{service.heading}</h2>
          <p>{service.summary}</p>
          <div className="finder-question"><strong>Bring this to the conversation</strong><p>{situations[selected].prompt}</p></div>
          <p className="finder-output"><strong>Possible working outcome</strong> {service.output}</p>
          <div className="finder-actions"><button className="btn gold" type="button" onClick={() => { dialog.current?.close(); onDiscuss(selected); }}>Discuss {service.title.toLowerCase()}</button><button type="button" className="text-link" onClick={() => { setSelected(null); requestAnimationFrame(() => heading.current?.focus()); }}>Choose again</button></div>
        </div> :
        <div className="finder-body" key="choose"><p className="eyebrow">Your business</p><h2 id="finder-heading" ref={heading} tabIndex={-1}>Which decision is in front of you?</h2>
          <div className="finder-choices">{situations.map((s,i) => <button key={s.situation} type="button" onClick={() => choose(i)}><Icon name={services[i].title}/><span>{s.situation}</span></button>)}</div>
        </div>}
    </dialog>
  </>;
}
