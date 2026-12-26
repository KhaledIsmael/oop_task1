import type { Entity } from "../models/Entity";

export class Repository<T extends Entity> {
    private readonly items: T[] = [];

    add(item: T): void {
        if (this.items.some((existing) => existing.id === item.id)) {
            throw new Error(`Entity with ID ${item.id} already exists.`);
        }
        this.items.push(item);
    }

    remove(id: number): boolean {
        const index = this.items.findIndex((item) => item.id === id);
        if (index === -1) return false;
        this.items.splice(index, 1);
        return true;
    }

    getAll(): T[] {
        return [...this.items];
    }

    filter(predicate: (item: T) => boolean): T[] {
        return this.items.filter(predicate);
    }

    find(id: number): T | undefined;
    find(predicate: (item: T) => boolean): T | undefined;
    find(criteria: number | ((item: T) => boolean)): T | undefined {
        return typeof criteria === "number"
            ? this.items.find((item) => item.id === criteria)
            : this.items.find(criteria);
    }
}
