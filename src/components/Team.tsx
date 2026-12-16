"use client";

import Image from "next/image";
import { useState } from "react";
import { copy } from "@/content/copy";

const FIRST_ROW = 4;

type Member = (typeof copy.team.members)[number];

function MemberCard({ member }: { member: Member }) {
  return (
    <li className="w-[78%] text-center lg:text-left max-w-[18rem] shrink-0 snap-start lg:w-auto lg:max-w-none">
      <div className="relative aspect-[5/4] overflow-hidden rounded-brand bg-bt-sand lg:aspect-square">
        <Image
          src={member.image}
          alt={member.name}
          fill
          quality={92}
          sizes="420px"
          className="object-cover object-top"
        />
      </div>
      <h3 className="mt-4">{member.name}</h3>
      <p className="small mt-0.5 font-medium text-bt-accent-ink">{member.role}</p>
      <p className="mt-1.5">{member.bio}</p>
    </li>
  );
}

/** Below lg the whole team is one swipe row. From lg, the second row opens with Show More. */
export function Team() {
  const [open, setOpen] = useState(false);
  const { members, headline, showMore, showLess } = copy.team;

  return (
    <section id="team" aria-labelledby="team-heading" className="section">
      <div className="wrap">
        <h2 id="team-heading" className="text-center lg:text-left">{headline}</h2>
        <div className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:mt-8 lg:block lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          <ul className="team-group grid-cols-4 gap-6 lg:grid">
            {members.slice(0, FIRST_ROW).map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </ul>
          <div id="team-more" className={`expand team-more ${open ? "is-open" : ""}`}>
            <div>
              <ul className="team-group grid-cols-4 gap-6 lg:grid lg:pt-10">
                {members.slice(FIRST_ROW).map((m) => (
                  <MemberCard key={m.name} member={m} />
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 hidden justify-center lg:flex">
          <button
            type="button"
            className="btn-line"
            aria-expanded={open}
            aria-controls="team-more"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? showLess : showMore}
          </button>
        </div>
      </div>
    </section>
  );
}
