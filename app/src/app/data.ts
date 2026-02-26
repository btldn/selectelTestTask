export interface MenuItem {
  id: string;
  label: string;
  value: number;
}

export interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'type1',
    title: 'Тип 1',
    items: [
      { id: 'item1', label: 'Item 1', value: 20 },
      { id: 'item2', label: 'Item 2', value: 30 },
      { id: 'item3', label: 'Item 3', value: 40 },
      { id: 'item4', label: 'Item 4', value: 50 },
    ],
  },
  {
    id: 'type2',
    title: 'Тип 2',
    items: [
      { id: 'item5', label: 'Item 5', value: 15 },
      { id: 'item6', label: 'Item 6', value: 25 },
      { id: 'item7', label: 'Item 7', value: 35 },
    ],
  },
];
