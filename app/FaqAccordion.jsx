"use client";

import { useState } from "react";
import { track } from "../lib/analytics";

const FALLBACK = [
  { q: "How much is the entrance fee?", a: "[Entrance fee details — to be provided by MBG]" },
];

export default function FaqAccordion({ items }) {
  const [open, setOpen] = useState(0);
  const faqs = items && items.length > 0 ? items : FALLBACK;

  return (
    <ul className="faq">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <li className="faq__item" key={`${item.q}-${index}`}>
            <button
              type="button"
              className="faq__question"
              aria-expanded={isOpen}
              onClick={() => {
                if (!isOpen) track("faq_open", { question: item.q });
                setOpen(isOpen ? -1 : index);
              }}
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
