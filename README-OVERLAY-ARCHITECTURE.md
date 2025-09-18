overlay-kit 모달은 React Context 외부에서 실행되고있어서, `useParams()` 같은 Router 훅을 모달에서 직접 사용할 수 없음. Provider 순서에 따라 동작이 달라질 수 있음

이것을 해결하기 위해서 Router 인스턴스를 전역에서 관리하고, 모달에 필요한 데이터를 props로 주입 => 임시방편으로 처리할 수 있긴한데 필요한 메서드는 그때마다 인스턴스에 추가해줘야함..

사용법을 간단히 살펴보면 initializeRouterService(router) 을 통해 전역으로 router instance 초기화해주고 아래 형태로 모달을 다룸

```typescript
// 라우트 컴포넌트에서
openRouteOverlay<PostParams>((props) => <ExampleDialog {...props} />);
```

```typescript
function ExampleDialog({ payload, routerService }) {
  const { postId } = payload.params; // 파라미터 사용
  const navigate = () => routerService.navigate("/"); // 네비게이션
}
```

이렇게 처리하는것도 해결방법이긴 하겠지만, 전역 변수 사용으로 main.tsx 가 복잡해지고, router 인스턴스가 직접 노출된다. 또한 초기화 타이밍에 따른 에러가 발생할 수 있다.

결국 context providerless 형태로 처리하면 더 편하지않을까 생각함

```ts
import { create } from "zustand";

interface OverlayStore {
  modals: Array<{
    id: string;
    component: React.ComponentType<any>;
    props: any;
  }>;
  openModal: (component: React.ComponentType<any>, props?: any) => string;
  closeModal: (id: string) => void;
}

export const useOverlayStore = create<OverlayStore>((set, get) => ({
  modals: [],
  openModal: (component, props = {}) => {
    const id = Math.random().toString(36);
    set((state) => ({
      modals: [...state.modals, { id, component, props }],
    }));
    return id;
  },
  closeModal: (id) => {
    set((state) => ({
      modals: state.modals.filter((modal) => modal.id !== id),
    }));
  },
}));
```

제가 사내에서 오버레이를 다룰때는 위처럼 다루고있습니다

```tsx
function SampleComponent() {
  const { params } = useParams();
  const openModal = useOverlayStore((state) => state.openModal);

  const handleOpen = () => {
    openModal(ExampleDialog, { postId: params.postId });
  };
}

function ExampleDialog({ postId }) {}
```
