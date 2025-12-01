import type { ITransformUnit, IUnit } from "../types";

export const transformData = (units: IUnit[]): ITransformUnit[] => {
  return units.reduce((acc: ITransformUnit[], currentUnit: IUnit) => {
    if (!currentUnit.parent) {
      return [
        ...acc,
        {
          id: currentUnit.id,
          name: currentUnit.name,
          children: [],
        },
      ];
    }

    return recoursiveData(acc, currentUnit);
  }, []);
};

export const recoursiveData = (
  acc: ITransformUnit[],
  currentUnit: IUnit
): ITransformUnit[] => {
  const parentIndex = acc.findIndex((item) => item.id === currentUnit.parent);

  if (parentIndex >= 0) {
    acc[parentIndex] = {
      ...acc[parentIndex],
      children: [
        ...acc[parentIndex].children,
        { id: currentUnit.id, name: currentUnit.name, children: [] },
      ],
    };
    return acc;
  }

  return acc.map((item) => ({
    ...item,
    children: recoursiveData(item.children, currentUnit),
  }));
};
