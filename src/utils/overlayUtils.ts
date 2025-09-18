import { overlay } from "overlay-kit";
import { getRouterService } from "../services/routerService";
import type { RouterService } from "../services/routerService";

export interface RouteOverlayProps {
  onClose: () => void;
  isOpen: boolean;
  routerService: RouterService;
}

export interface RouteOverlayPayload<T = Record<string, unknown>> {
  params: T;
  currentPath: string;
}

export function openRouteOverlay<T = Record<string, unknown>>(
  component: (
    props: RouteOverlayProps & { payload: RouteOverlayPayload<T> }
  ) => React.ReactElement
): void {
  try {
    const routerService = getRouterService();
    const payload: RouteOverlayPayload<T> = {
      params: routerService.getParams<T>(),
      currentPath: routerService.getCurrentPath(),
    };

    overlay.open(({ close, isOpen }) =>
      component({
        onClose: close,
        isOpen,
        routerService,
        payload,
      })
    );
  } catch (error) {
    throw new Error(
      "openRouteOverlay를 사용하려면 RouterService가 초기화되어야 합니다. "
    );
  }
}
