export type PackageIdentity = Readonly<{
  name: string;
}>;

export const createPackageIdentity = (name: string): PackageIdentity => {
  if (name.trim().length === 0) {
    throw new Error("Package identity name is required.");
  }

  return {
    name,
  };
};
