// Loads data from a service and tracks loading / error state.
// Usage: const { data, loading, error, reload } = useAsync(() => eventsService.getAll(), []);
// reload() refreshes quietly: the old data stays on screen until the new data arrives.
import { useCallback, useEffect, useState } from 'react';

export function useAsync(loader, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(loader, deps);

  const reload = useCallback(
    () =>
      run()
        .then((data) => setState({ data, loading: false, error: null }))
        .catch((err) =>
          setState((s) => ({
            ...s,
            loading: false,
            error: err.message || 'Something went wrong.',
          })),
        ),
    [run],
  );

  useEffect(() => {
    let active = true;
    setState((s) => (s.loading ? s : { ...s, loading: true }));
    run()
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch(
        (err) =>
          active &&
          setState({ data: null, loading: false, error: err.message || 'Something went wrong.' }),
      );
    return () => {
      active = false;
    };
  }, [run]);

  return { ...state, reload };
}
