import * as Dialog from "@radix-ui/react-dialog";
import { privacy } from "@/data/siteContent";

export function PrivacyDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-x-4 top-1/2 z-50 max-h-[85vh] -translate-y-1/2 overflow-y-auto rounded-2xl border border-line bg-sheet p-6 focus:outline-none sm:inset-x-auto sm:left-1/2 sm:w-full sm:max-w-xl sm:-translate-x-1/2 md:p-8">
          <Dialog.Title className="text-3xl text-ink">{privacy.title}</Dialog.Title>
          <Dialog.Description className="mt-3 text-base text-muted">{privacy.intro}</Dialog.Description>
          <div className="mt-6 space-y-5">
            {privacy.sections.map((section) => (
              <section key={section.title}>
                <h3 className="text-xl text-ink">{section.title}</h3>
                <p className="mt-1 text-base text-muted">{section.text}</p>
              </section>
            ))}
          </div>
          <Dialog.Close className="mt-8 inline-flex min-h-11 items-center justify-center rounded-md bg-sage px-5 text-base font-medium text-paper transition-colors duration-200 hover:bg-sage-deep">
            Sluiten
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
