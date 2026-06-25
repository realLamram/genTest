import { useNavigate, useSearchParams } from "react-router-dom";

type UseUrlParams = {
  getParam: (key: string) => string | null;
  setParam: (key: string, value: string | null) => void;
  setParams: (params: Record<string, string | null>) => void;
  removeParam: (key: string) => void;
  resetParams: () => void;
};

export default function useUrlParams(): UseUrlParams {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const getParam = (key: string): string | null => {
    return searchParams.get(key);
  };

  const setParam = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);

    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }

    setSearchParams(newParams, { replace: true });
  };

  const setParams = (params: Record<string, string | null>) => {
    const newParams = new URLSearchParams(searchParams);

    Array.from(newParams.keys()).forEach((key) => {
      if (!(key in params)) {
        newParams.delete(key);
      }
    });

    if (Object.keys(params).length === 0) {
      resetParams();
      return;
    }
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });

    // setSearchParams(newParams, { replace: true });
    navigate(
      {
        pathname: location.pathname,
        search: newParams.toString(),
        hash: location.hash,
      },
      { replace: true },
    );
  };

  const removeParam = (key: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete(key);
    setSearchParams(newParams, { replace: true });
  };

  const resetParams = () => {
    navigate(
      { pathname: location.pathname, hash: location.hash },
      { replace: true },
    );
  };

  return { getParam, setParam, setParams, removeParam, resetParams };
}
