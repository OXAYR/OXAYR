import { Fragment, type CSSProperties } from "react";

/** A heading whose words rise out of their own line when reached. Lines split on "\n". */
export function Kinetic({ text, id, as: Tag = "h2", className = "sw-title" }: { text: string; id?: string; as?: "h1" | "h2"; className?: string }) {
  let index = 0;
  return (
    <Tag id={id} className={className} data-kinetic>
      {text.split("\n").map((line, l) => (
        <Fragment key={l}>
          {l > 0 && <br />}
          {line.split(" ").map((word, w) => (
            <Fragment key={w}>
              {w > 0 && " "}
              <span className="w" style={{ "--wi": index++ } as CSSProperties}><span>{word}</span></span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}
