import { CommandDialog, CommandItem, CommandList } from "cmdk";
import { useEffect, useState } from "react";

const CommandPalette = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const jump = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandList>
        {["about", "skills", "github", "projects", "education", "contact"].map(
          (s) => (
            <CommandItem
              key={s}
              onSelect={() => {
                jump(s);
                setOpen(false);
              }}
            >
              Go to {s}
            </CommandItem>
          )
        )}
      </CommandList>
    </CommandDialog>
  );
};

export default CommandPalette;
