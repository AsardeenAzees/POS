export type DomainPackageInfo = Readonly<{
  packageName: "@pos/domain";
  layer: "domain";
}>;

export const getDomainPackageInfo = (): DomainPackageInfo => {
  return {
    packageName: "@pos/domain",
    layer: "domain",
  };
};
