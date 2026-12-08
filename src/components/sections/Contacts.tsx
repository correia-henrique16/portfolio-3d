import ArrowIcon from '../../assets/contacts/arrow.svg?react'
import TransferIcon from '../../assets/contacts/transfer.svg?react'

type ContactLink = {
  label: string;
  href: string;
  kind: "external" | "download";
};

const social: ContactLink[] = [
  { label: "GitHub", href: "https://github.com/correia-henrique16", kind: "external" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/henrique-correia-a0633a313/", kind: "external" },
  { label: "CV", href: "https://github.com/correia-henrique16/portfolio-3d/releases/download/cv-latest/CV_Henrique_Correia.pdf", kind: "download" },
];

export function Contacts() {
    return (
        <section
        id="contacts"
        className="w-full max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-16 border-t border-text2/20 font-texts pointer-events-auto"
        >
            <h2
            className="font-titles text-2xl sm:text-3xl uppercase text-text1 mb-12 contacts-reveal-motion"
            data-scroll-reveal="contacts"
            data-scroll-reveal-motion
            >
                Contac<span>tos</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-start">
                <div data-scroll-reveal="contacts">
                    <div className="contacts-reveal-motion" data-scroll-reveal-motion>
                        <div className="flex flex-col gap-6">
                            <div>
                                <span className="block text-sm font-semibold uppercase tracking-widest text-text2 mb-2">
                                    Email
                                </span>

                                <a
                                href="mailto:correiahenrique8@gmail.com"
                                className="text-base sm:text-lg text-text1 hover:text-highlight transition-colors"
                                >
                                    correiahenrique8@gmail.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div data-scroll-reveal="contacts">
                    <div className="contacts-reveal-motion" data-scroll-reveal-motion>
                        <span className="block text-sm font-semibold uppercase tracking-widest text-text2 mb-3">
                            Social
                        </span>

                        <ul className="flex flex-col gap-2.5">
                            {social.map(({ label, href, kind }) => (
                            <li key={label}>
                                <a
                                href={href}
                                target = "_blank"
                                rel={kind === "external" ? "noreferrer" : undefined}
                                download={kind === "download" ? true : undefined}
                                className="group inline-flex items-center gap-2 text-lg font-medium text-text1 hover:text-highlight transition-colors"
                                >
                                    {label}

                                    {kind === "download" ? (
                                        <ArrowIcon className="w-4 h-4 text-text1 group-hover:text-highlight group-hover:translate-y-0.5 transition-all" />
                                    ) : (
                                        <TransferIcon className="w-4 h-4 text-text1 group-hover:text-highlight group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                    )}
                                </a>
                            </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div data-scroll-reveal="contacts">
                    <div className="contacts-reveal-motion flex flex-col justify-between h-full gap-8 md:items-end md:text-right" data-scroll-reveal-motion>
                        <div>
                            <p className="text-sm text-text2">
                                Desenvolvido por
                            </p>
                            <p className="text-lg font-semibold text-highlight mt-0.5">
                                Henrique <span>Correia</span>
                            </p>
                        </div>

                        <span className="text-xs text-text2/70">
                            © {new Date().getFullYear()}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}