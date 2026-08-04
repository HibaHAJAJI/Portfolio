import { useState } from "react";
import { cn } from "../utils/cn";

const C = {
  comment: "text-zinc-500 italic",
  keyword: "text-emerald-400",
  annotation: "text-sky-400",
  string: "text-amber-300",
  type: "text-violet-300",
  func: "text-sky-300",
  plain: "text-zinc-300",
  punct: "text-zinc-500",
  tag: "text-pink-400",
};

const FILES = {
  java: {
    name: "PatientController.java",
    lines: [
      [{ t: "// HealthCare+ — API REST sécurisée (Spring Boot)", c: C.comment }],
      [{ t: "@RestController", c: C.annotation }],
      [
        { t: "@RequestMapping", c: C.annotation },
        { t: '("/api/patients")', c: C.string },
      ],
      [
        { t: "public ", c: C.keyword },
        { t: "class", c: C.keyword },
        { t: " PatientController ", c: C.type },
        { t: "{", c: C.punct },
      ],
      [],
      [{ t: "    @GetMapping", c: C.annotation }],
      [
        { t: "    public ", c: C.keyword },
        { t: "ResponseEntity", c: C.type },
        { t: "<", c: C.punct },
        { t: "Page", c: C.type },
        { t: "<", c: C.punct },
        { t: "PatientDto", c: C.type },
        { t: ">> ", c: C.punct },
        { t: "getAll", c: C.func },
        { t: "(", c: C.punct },
      ],
      [
        { t: "            @RequestParam", c: C.annotation },
        { t: "(", c: C.punct },
        { t: "defaultValue", c: C.plain },
        { t: ' = "0"', c: C.string },
        { t: ") ", c: C.punct },
        { t: "int", c: C.keyword },
        { t: " page", c: C.plain },
        { t: ") {", c: C.punct },
      ],
      [
        { t: "        return ", c: C.keyword },
        { t: "patientService", c: C.plain },
        { t: ".", c: C.punct },
        { t: "findAll", c: C.func },
        { t: "(page);", c: C.punct },
      ],
      [{ t: "    }", c: C.punct }],
      [{ t: "}", c: C.punct }],
    ],
  },
  jsx: {
    name: "App.jsx",
    lines: [
      [{ t: "// HealthCare+ — Interface React", c: C.comment }],
      [
        { t: "const", c: C.keyword },
        { t: " App", c: C.type },
        { t: " = ", c: C.punct },
        { t: "() => {", c: C.punct },
      ],
      [
        { t: "  const", c: C.keyword },
        { t: " { user }", c: C.plain },
        { t: " = ", c: C.punct },
        { t: "useAuth", c: C.func },
        { t: "();", c: C.punct },
      ],
      [],
      [
        { t: "  if", c: C.keyword },
        { t: " (!user) ", c: C.plain },
        { t: "return", c: C.keyword },
        { t: " <", c: C.tag },
        { t: "Login", c: C.type },
        { t: " />;", c: C.tag },
      ],
      [],
      [
        { t: "  return", c: C.keyword },
        { t: " (", c: C.punct },
      ],
      [
        { t: "    <", c: C.tag },
        { t: "DashboardLayout", c: C.type },
        { t: ">", c: C.tag },
      ],
      [
        { t: "      <", c: C.tag },
        { t: "PatientsPage", c: C.type },
        { t: " />", c: C.tag },
      ],
      [
        { t: "    </", c: C.tag },
        { t: "DashboardLayout", c: C.type },
        { t: ">", c: C.tag },
      ],
      [{ t: "  );", c: C.punct }],
      [{ t: "};", c: C.punct }],
    ],
  },
};

/**
 * Fenêtre de terminal stylisée : fenêtre macOS, onglets Java / React,
 * coloration syntaxique et curseur clignotant.
 */
export default function Terminal() {
  const [active, setActive] = useState("java");
  const file = FILES[active];

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div
        className="absolute -inset-6 -z-10 rounded-3xl bg-accent-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-2xl border border-edge bg-[#0c0e11] shadow-2xl shadow-black/60">
        {/* Barre de titre */}
        <div className="flex items-center gap-2 border-b border-edge bg-panel px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
          <div className="ml-4 flex items-center gap-1 overflow-x-auto">
            {Object.entries(FILES).map(([key, f]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActive(key)}
                aria-pressed={active === key}
                className={cn(
                  "whitespace-nowrap rounded-md px-3 py-1 font-mono text-xs transition-colors",
                  active === key
                    ? "bg-[#14171c] text-accent-300"
                    : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>

        {/* Code */}
        <div className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-6 sm:text-[13px]">
          {file.lines.map((line, i) => (
            <div key={i} className="flex whitespace-pre">
              <span className="mr-4 w-6 shrink-0 select-none text-right text-zinc-600">
                {i + 1}
              </span>
              <span className="text-zinc-400">
                {line.length === 0
                  ? " "
                  : line.map((tok, j) => (
                      <span key={j} className={tok.c}>
                        {tok.t}
                      </span>
                    ))}
              </span>
            </div>
          ))}
          <div className="flex">
            <span className="mr-4 w-6 shrink-0 select-none text-right text-accent-400">❯</span>
            <span
              className="mt-[5px] inline-block h-[15px] w-2 bg-accent-400/90 cursor-blink"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
