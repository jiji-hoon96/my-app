import { Dialog } from "@base-ui-components/react";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { overlay } from "overlay-kit";
import styles from "./index.module.css";

export const Route = createFileRoute("/$postId")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/$postId"!
      <button
        onClick={() => {
          overlay.open(({ close, isOpen }) => (
            <ExampleDialog onClose={close} isOpen={isOpen} />
          ));
        }}
      >
        Open Overlay
      </button>
    </div>
  );
}

function ExampleDialog({
  onClose,
  isOpen,
}: {
  onClose: () => void;
  isOpen: boolean;
}) {
  const { postId } = useParams({
    from: "/$postId",
  });
  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Trigger className={styles.Button}>
        View notifications {postId}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.Backdrop} />
        <Dialog.Popup className={styles.Popup}>
          <Dialog.Title className={styles.Title}>Notifications</Dialog.Title>
          <Dialog.Description className={styles.Description}>
            You are all caught up. Good job!
          </Dialog.Description>
          <div className={styles.Actions}>
            <Dialog.Close className={styles.Button}>Close</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
