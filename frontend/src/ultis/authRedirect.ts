export const getProtectedDestination = (targetPath: string, isAuthenticated: boolean): string => {
  return isAuthenticated
    ? targetPath
    : `/login?redirect=${encodeURIComponent(targetPath)}`;
};