"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Repository = void 0;
class Repository {
    items = [];
    add(item) {
        if (this.items.some((existing) => existing.id === item.id)) {
            throw new Error(`Entity with ID ${item.id} already exists.`);
        }
        this.items.push(item);
    }
    remove(id) {
        const index = this.items.findIndex((item) => item.id === id);
        if (index === -1)
            return false;
        this.items.splice(index, 1);
        return true;
    }
    getAll() {
        return [...this.items];
    }
    filter(predicate) {
        return this.items.filter(predicate);
    }
    find(criteria) {
        return typeof criteria === "number"
            ? this.items.find((item) => item.id === criteria)
            : this.items.find(criteria);
    }
}
exports.Repository = Repository;
