interface MinimalRouter {
  navigate: (options: { to: string; replace?: boolean }) => Promise<void>;
  state: {
    location: {
      pathname: string;
    };
    matches: Array<{
      params: Record<string, unknown>;
      routeId: string;
    }>;
  };
}

export interface RouterService {
  navigate: (path: string, options?: { replace?: boolean }) => Promise<void>;
  getParams: <T = Record<string, unknown>>() => T;
  getCurrentPath: () => string;
}

class RouterServiceImpl implements RouterService {
  constructor(private router: MinimalRouter) {}

  async navigate(path: string, options?: { replace?: boolean }): Promise<void> {
    await this.router.navigate({
      to: path,
      replace: options?.replace ?? false,
    });
  }

  getParams<T = Record<string, unknown>>(): T {
    const matches = this.router.state.matches;

    if (matches && matches.length > 0) {
      const currentMatch = matches[matches.length - 1];
      return currentMatch.params as T;
    }

    return {} as T;
  }

  getCurrentPath(): string {
    return this.router.state.location.pathname;
  }
}

let routerServiceInstance: RouterService | null = null;

export function initializeRouterService(router: MinimalRouter): void {
  routerServiceInstance = new RouterServiceImpl(router);
}

export function getRouterService(): RouterService {
  if (!routerServiceInstance) {
    throw new Error(
      "RouterService가 초기화되지 않았습니다. initializeRouterService()를 먼저 호출해주세요."
    );
  }
  return routerServiceInstance;
}

export function createRouterService(router: MinimalRouter): RouterService {
  return new RouterServiceImpl(router);
}
