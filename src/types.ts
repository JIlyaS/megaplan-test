export interface IUnit {
  id: number;
  name: string;
  parent: number | null;
}

export interface ITransformUnit {
  id: number;
  name: string;
  children: ITransformUnit[];
}
