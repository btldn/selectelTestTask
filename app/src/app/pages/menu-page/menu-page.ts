import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MENU_SECTIONS,
  MenuItem,
  MenuSection,
} from '../../data';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-page.html',
  styleUrl: './menu-page.css',
})
export class MenuPage {
  sections: MenuSection[] = MENU_SECTIONS;
  items: MenuItem[] = this.sections[0]?.items ?? [];

  currentSectionId: string = this.sections[0]?.id ?? '';
  currentSectionTitle: string = this.sections[0]?.title ?? '';

  selectedItemIds: string[] = [];
  selectedCount: number = 0;
  totalValue: number = 0;

  onSectionClick(sectionId: string): void {
    this.currentSectionId = sectionId;
    const section = this.sections.find((s) => s.id === sectionId);

    if (!section) {
      return;
    }

    this.currentSectionTitle = section.title;
    this.items = section.items;

    this.selectedItemIds = [];
    this.recalculateStats();
  }

  isItemSelected(itemId: string): boolean {
    return this.selectedItemIds.includes(itemId);
  }

  onToggleItem(itemId: string, checked: boolean): void {
    if (checked) {
      if (!this.selectedItemIds.includes(itemId)) {
        this.selectedItemIds.push(itemId);
      }
    } else {
      this.selectedItemIds = this.selectedItemIds.filter(
        (id) => id !== itemId,
      );
    }

    this.recalculateStats();
  }

  recalculateStats(): void {
    this.selectedCount = this.selectedItemIds.length;

    this.totalValue = this.items
      .filter(item => this.selectedItemIds.includes(item.id))
      .reduce((sum, item) => sum + item.value, 0);
  }
}
