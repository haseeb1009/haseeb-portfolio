import { useEffect } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function CommandMenu({ open, onOpenChange }: Props) {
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
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigate">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              scrollToId("experience");
            }}
          >
            Go to Experience
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              scrollToId("skills");
            }}
          >
            Go to Skills
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              scrollToId("projects");
            }}
          >
            Go to Projects
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              scrollToId("blog");
            }}
          >
            Go to Blog
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              scrollToId("contact");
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


