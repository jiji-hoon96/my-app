import { Dialog } from "@base-ui-components/react";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { openRouteOverlay } from "../utils/overlayUtils";
import type {
  RouteOverlayProps,
  RouteOverlayPayload,
} from "../utils/overlayUtils";
import styles from "./index.module.css";

export const Route = createFileRoute("/$postId")({
  component: RouteComponent,
});

interface PostParams {
  postId: string;
}

function RouteComponent() {
  const { postId } = useParams({
    from: "/$postId",
  });

  const handleOpenOverlay = () => {
    openRouteOverlay<PostParams>((props) => <ExampleDialog {...props} />);
  };

  return (
    <div>
      Hello {postId}
      <button type="button" onClick={handleOpenOverlay}>
        Open Overlay
      </button>
    </div>
  );
}

interface ExampleDialogProps extends RouteOverlayProps {
  payload: RouteOverlayPayload<PostParams>;
}

function ExampleDialog({
  onClose,
  isOpen,
  routerService,
  payload,
}: ExampleDialogProps) {
  const { postId } = payload.params;

  const handleNavigateToHome = async () => {
    await routerService.navigate("/");
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.Backdrop} />
        <Dialog.Popup className={styles.Popup}>
          <Dialog.Title className={styles.Title}>Notifications</Dialog.Title>
          <Dialog.Description className={styles.Description}>
            현재 게시물 ID: {postId}
            <br />
            현재 경로: {payload.currentPath}
          </Dialog.Description>
          <div className={styles.Actions}>
            <button
              type="button"
              className={styles.Button}
              onClick={handleNavigateToHome}
            >
              홈으로 이동
            </button>
            <Dialog.Close className={styles.Button}>닫기</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
