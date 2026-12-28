import { ExternalLink } from "lucide-react";

/** Google Form for joining the Dramawale volunteer team. */
export const JOIN_FORM_URL = "https://forms.gle/Rv9QuhgeeNY2i94F8";

export function JoinFormCta() {
  return (
    <section id="ready-to-join" className="scroll-mt-20 bg-[#FAF6F0] py-16" aria-label="Join the Dramawale team">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="mb-3 font-display text-2xl font-bold text-[#1F2340] sm:text-3xl">Ready to Join?</h2>
        <p className="mb-8 text-[#4A4A4A]">
          Click the button below and fill in a short form. It takes about 3 minutes, and we will contact you on call or
          WhatsApp.
        </p>
        <a
          href={JOIN_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-[#7C1D2F] px-9 py-4 text-lg font-bold text-white shadow-[0_10px_30px_rgba(124,29,47,0.35)] transition hover:-translate-y-0.5 hover:bg-[#6A1827]"
        >
          🎭 Fill the Joining Form
          <ExternalLink className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
        </a>
        <p className="mt-4 text-sm text-[#4A4A4A]/80">The form opens in a new tab.</p>
      </div>
    </section>
  );
}
