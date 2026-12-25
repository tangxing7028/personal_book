import css from "./chart.module.css";
import { PriceChart } from "./PriceChart";

// Only split standalone Markdown chart directives, never ordinary lesson prose.
export function PriceArticle({ html }: { html: string }) {
  return <div className="lesson-content">
    {html.split(/<p>\[daily ([0-9. /]+)\]<\/p>/g).map((part, i) =>
      i % 2 ? <PriceChart key={part+i} spec={part} /> :
        <div className={css.prose} key={i} dangerouslySetInnerHTML={{ __html: part }} />
    )}
  </div>;
}
