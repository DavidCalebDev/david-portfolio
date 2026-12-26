// David Caleb's interlocking DC mark. The D takes the current text color.
export default function Logo({ className = "h-7 w-auto" }: { className?: string }) {
    return (
        <svg viewBox="80 85 737 427" className={className} aria-hidden="true">
            <path fill="#8fb3e3" d="M815 87H635C515 87 430 180 430 297C430 415 515 510 635 510H815V408H635C575 408 522 360 522 297C522 235 575 190 635 190H815Z" />
            <path fill="currentColor" d="M86 87H320C440 87 522 180 522 297C522 415 440 510 320 510H82L124 408H285C355 408 408 360 408 297C408 235 355 185 285 185H190V268H86Z" />
        </svg>
    );
}
