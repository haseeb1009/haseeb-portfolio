import { useEffect, useRef } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function goToSection(id: string) {
  const hash = `#${id}`;
  if (window.location.hash !== hash) {
    window.location.hash = hash; // the browser scrolls to and focuses the section
    return;
  }
  const section = document.getElementById(id);
  section?.scrollIntoView();
  section?.focus({ preventScroll: true });
}

export default function CommandMenu({ open, onOpenChange }: Props) {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const targetSectionRef = useRef<string | null>(null);

  const goTo = (id: string) => {
    targetSectionRef.current = id;
    onOpenChange(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <CommandDialog
      title="Command menu"
      open={open}
      onOpenChange={onOpenChange}
      onOpenAutoFocus={() => {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        targetSectionRef.current = null;
      }}
      onCloseAutoFocus={() => {
        // Go to the chosen section, or put focus back where it was.
        if (targetSectionRef.current) goToSection(targetSectionRef.current);
        else previousFocusRef.current?.focus();
      }}
    >
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigate">
          <CommandItem
            onSelect={() => {
              goTo("experience");
            }}
          >
            Go to Experience
          </CommandItem>
          <CommandItem
            onSelect={() => {
              goTo("skills");
            }}
          >
            Go to Skills
          </CommandItem>
          <CommandItem
            onSelect={() => {
              goTo("projects");
            }}
          >
            Go to Projects
          </CommandItem>
          <CommandItem
            onSelect={() => {
              goTo("blog");
            }}
          >
            Go to Blog
          </CommandItem>
          <CommandItem
            onSelect={() => {
              goTo("contact");
            }}
          >
            Go to Contact
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Links">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open("https://github.com/haseeb1009", "_blank", "noopener,noreferrer");
            }}
          >
            Open GitHub <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open("https://linkedin.com/in/haseeb1009", "_blank", "noopener,noreferrer");
            }}
          >
            Open LinkedIn <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open("https://dev.to/haseeb1009", "_blank", "noopener,noreferrer");
            }}
          >
            Open DEV.to <CommandShortcut>↗</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.location.href = "mailto:haseeb.940@gmail.com";
            }}
          >
            Email me <CommandShortcut>@</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}


