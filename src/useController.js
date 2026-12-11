import { useEffect } from 'react';

export function useController(ref, load, showFailure) {
  useEffect(() => {
    const container = ref.current;
    let active = true;
    let cleanup;
    load().then(mount => {
      if (active) cleanup = mount(container);
    }).catch(error => {
      console.error('Could not initialize this page.', error);
      if (active) showFailure(container);
    });
    return () => {
      active = false;
      cleanup?.();
    };
  }, [ref, load, showFailure]);
}
