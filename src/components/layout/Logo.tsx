import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/** Logo firmy w wersji na ciemne tło (biały napis). Plik do pobrania: public/img/logo-rafbud.svg, na jasne tło: logo-rafbud.png. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="54 45 200 59" role="img" aria-label={site.name} className={cn("h-9 w-auto sm:h-12", className)}>
      <path fill="#02568a" d="M66.8 65.2 84.5 52.9Q87 51.3 90 51.3 100 51.5 100 57.5 100 59.6 97.5 61.5L89.3 67 78.6 73.2ZM83.6 71 88.6 74.2 100.4 66.2 118 67V82.5L100.3 81.6 93 86.6V83.2L83.6 76.6ZM55 65 88 87V102.8L83.3 99.6V91.8L78 88.4V96L55 80.6Z"/>
      <path fill="#0099e5" d="M55 65 79 49.3Q84.5 46 90 46 97 46 102.5 49.6 107.6 53.2 107.6 58V61.6H126V77.6L118 82.5V67L100.4 66.2 88.6 74.2 83.6 71 97.5 61.5Q100 59.6 100 57.5 100 54.8 96.5 52.9 93.5 51.3 90 51.3 87 51.3 84.5 52.9L66.8 65.2 93 83.2V99.5L88 102.8V87Z"/>
      <path fill="none" stroke="#fff" strokeWidth="2.7" d="M141.4 77.5V62.7H151.5Q155.6 62.7 155.6 67.2T151.5 71.7H144.6M182.9 77.5V62.7H195M186.5 69.7H194.5M202 69.2H209.6M209.4 69.2Q212.6 69.2 212.6 65.9T209.4 62.7H198.4V76.2H209.4Q212.8 76.2 212.8 72.7T209.4 69.2M217.5 61.3V69Q217.5 76.2 225 76.2T232.4 69V61.3M237.4 62.7H246.5Q251.8 62.7 251.8 69.4T246.5 76.2H237.4Z"/>
      <path fill="#fff" d="M147.2 72.9 151 71.5 158.2 77.5H153.6ZM159 77.5 168.2 61.2H170.8L180 77.5H176.4L169.5 65.2 162.4 77.5ZM167 71.2H173.5L175 73.9H167Z"/>
    </svg>
  );
}
