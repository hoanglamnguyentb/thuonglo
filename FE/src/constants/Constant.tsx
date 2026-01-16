import { Tag } from 'antd';

type ConstantDefinition = Record<string, string | number>;
type ConstantItem = {
  displayName: string;
  color?: string;
  icon?: string;
  image?: string;
};
type ConstantData = Record<string | number, ConstantItem>;

export function createConstant<T extends ConstantDefinition>(definition: T, data: ConstantData) {
  return {
    ...definition,
    data,

    getDisplayName(value: number | string): string {
      return this.data[value]?.displayName || '';
    },

    getColor(value: number | string): string | undefined {
      return this.data[value]?.color;
    },

    getIcon(value: number | string): string | undefined {
      return this.data[value]?.icon;
    },

    getImage(value: number | string): string | undefined {
      return this.data[value]?.image;
    },

    getDropdownList(): { label: string; value: number | string }[] {
      return Object.entries(this.data).map(([key, value]) => ({
        label: value.displayName,
        value: isNaN(Number(key)) ? key : Number(key),
      }));
    },

    getDropdownListKey(): { label: string; value: number }[] {
      return Object.entries(this.data).map(([key, value]) => ({
        label: value.displayName,
        value: Number(key),
      }));
    },

    getTag(value: number | string) {
      const item = this.data[value];
      if (!item) return null;

      return <Tag color={item.color}>{item.displayName}</Tag>;
    },
  };
}
