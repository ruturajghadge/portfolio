export const RUN_COMMAND_EVENT = "terminal:run";

/** Smooth-scrolls to an element by id. */
export function scrollToId(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Scrolls to the terminal, then asks it to type and run a command. */
export function runInTerminal(command: string) {
  scrollToId("terminal");
  window.dispatchEvent(
    new CustomEvent<string>(RUN_COMMAND_EVENT, { detail: command })
  );
}
