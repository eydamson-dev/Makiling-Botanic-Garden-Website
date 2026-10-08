"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How much is the entrance fee?",
    a: "[Entrance fee details — to be provided by MBG]",
  },
  {
    q: "Do I need to book in advance?",
    a: "[Answer to be provided by MBG]",
  },
  {
    q: "Can I bring my own food and drinks?",
    a: "[Answer to be provided by MBG]",
  },
  { q: "Are guided tours available?", a: "[Answer to be provided by MBG]" },
  {
    q: "Is the garden suitable for kids and seniors?",
    a: "[Answer to be provided by MBG]",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="faq">
      {FAQS.map((item, index) => {
        const isOpen = open === index;
        return (
          <li className="faq__item" key={item.q}>
            <button
              type="button"
              className="faq__question"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : index)}
            >
              <span>{item.q}</span>
              <span className="faq__mark" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen ? <p className="faq__answer">{item.a}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}
