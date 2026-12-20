import { CaretDown } from "@phosphor-icons/react";
import { useState } from "react";
import { useScrollReveal } from "./useScrollReveal";

const FAQ_ITEMS = [
  {
    q: "Does Finder write things I have not done?",
    a: "No. Tailoring only selects, reorders and rephrases facts saved in your fact bank. Skills you lack go into a learning gap list.",
  },
  {
    q: "How is the match score worked out?",
    a: "Finder extracts the required and preferred skills from the job description and compares them with the skills in your profile. The breakdown shows what matched, what is missing and why.",
  },
  {
    q: "Does it work for roles outside software?",
    a: "Finder compares the skills listed in a job description with the skills in your profile, so it is not tied to one field. It is a prototype, so scores are most reliable for postings that list skills clearly.",
  },
  {
    q: "Does Finder apply to jobs for me?",
    a: "No. You apply yourself. Finder helps you pick where to apply, prepares the resume and tracks the application.",
  },
  {
    q: "Can I change what Finder suggests?",
    a: "Yes. Every edit appears as a diff, and nothing is exported until you approve it.",
  },
  {
    q: "What do I get at the end?",
    a: "An ATS friendly PDF resume built from your approved edits, plus a saved match report for the job.",
  },
  {
    q: "Is Finder free?",
    a: "Finder is a prototype and is free to use for now.",
  },
  {
    q: "Who can see my data?",
    a: "Your profile and fact bank live in your own account and are protected by row level security, so other users cannot read them.",
  },
];

export function FAQ() {
  const { ref, visible } = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="lv2-section lv2-section-base">
      <div
        ref={ref}
        className={visible ? "lv2-container lv2-reveal is-visible" : "lv2-container lv2-reveal"}
      >
        <div className="lv2-faq-wrap">
          <div className="lv2-faq-intro">
            <h2 className="lv2-section-heading">Frequently asked questions</h2>
            <p className="lv2-body-3">
              Clear answers on fact bank limits, how scores are calculated and how your account
              data is isolated.
            </p>
          </div>
          <div className="lv2-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="lv2-faq-item">
                  <button
                    type="button"
                    className="lv2-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className="lv2-title-1">{item.q}</span>
                    <CaretDown
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className={isOpen ? "lv2-caret is-open" : "lv2-caret"}
                    />
                  </button>
                  {isOpen && <p className="lv2-faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
