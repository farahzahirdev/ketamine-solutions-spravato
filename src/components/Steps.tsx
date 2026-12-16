import { copy } from "@/content/copy";
import { CtaPair } from "./CtaPair";

export function Steps() {
  const { schedule } = copy.steps;
  return (
    <section id="how-it-works" aria-labelledby="steps-heading" className="section bg-bt-sand">
      <div className="wrap text-center lg:text-left">
        <h2 id="steps-heading">{copy.steps.headline}</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-10 lg:mt-8">
          {copy.steps.items.map((step, i) => (
            <li key={step.title} className="mx-auto max-w-md">
              <span className="font-heading text-3xl font-semibold leading-none text-bt-accent-ink" aria-hidden>
                {i + 1}
              </span>
              <div className="mt-2">
                <h3>{step.title}</h3>
                <p className="mt-1.5">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-brand bg-white p-5 sm:p-7 lg:mt-12">
          <h3>{schedule.title}</h3>
          <dl className="mt-4 grid gap-5 md:grid-cols-3 md:gap-10">
            {schedule.phases.map((phase) => (
              <div key={phase.weeks} >
                <dt className="font-semibold text-bt-ink">{phase.weeks}</dt>
                <dd>{phase.visits}</dd>
                <dd className="mt-2 flex justify-center gap-1.5 lg:justify-start" aria-hidden>
                  {Array.from({ length: phase.dots }, (_, i) => (
                    <span key={i} className="h-2.5 w-2.5 rounded-full bg-bt-accent-ink" />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="small mt-5">{schedule.note}</p>
        </div>

        <CtaPair className="mt-8" />
      </div>
    </section>
  );
}
